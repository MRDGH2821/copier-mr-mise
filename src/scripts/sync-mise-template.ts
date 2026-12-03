import { resolve } from "path";

type ToolSpec = string | { version: string };

const pin = process.argv.slice(2).includes("--pin");
const root = resolve(import.meta.dir, "../..");
const config = Bun.TOML.parse(
  await Bun.file(resolve(root, ".config/mise/config.toml")).text()
) as {
  tools: Record<string, ToolSpec>;
};
const templatePath = resolve(root, "template/.config/mise/config.toml.jinja");
const lines = (await Bun.file(templatePath).text()).split(/(?<=\n)/);
const versions = new Map<string, string>();

for (const [name, spec] of Object.entries(config.tools)) {
  const version = typeof spec === "string" ? spec : spec.version;
  if (version !== "latest") versions.set(name, version);
}

let inTools = false;
const seen = new Set<string>();
for (let index = 0; index < lines.length; index++) {
  const line = lines[index];
  if (line.trim() === "[tools]") {
    inTools = true;
    continue;
  }
  if (!inTools) continue;
  if (/^\s*\[/.test(line)) break;

  const match = line.match(
    /^(?:"([^"]+)"|([A-Za-z0-9_-]+))\s*=\s*(?:"([^"]+)"|\{\s*version\s*=\s*"([^"]+)")/
  );
  if (!match) {
    if (line.trim() && !/^\s*(?:#|\{%)/.test(line)) {
      throw new Error(`Unsupported template tool declaration: ${line.trim()}`);
    }
    continue;
  }
  const name = match[1] ?? match[2];
  if (seen.has(name))
    throw new Error(`Duplicate template declaration for ${name}`);
  seen.add(name);
  const current = match[3] ?? match[4];
  if (current === "latest" && !versions.has(name) && !pin) continue;

  let version = versions.get(name);
  if (!version) {
    const result = Bun.spawnSync(["mise", "latest", name], {
      cwd: root,
      stdout: "pipe",
      stderr: "pipe"
    });
    version = result.stdout.toString().trim();
    if (
      result.exitCode !== 0 ||
      !version ||
      version === "latest" ||
      /\s/.test(version)
    ) {
      const message = `Could not resolve latest version for ${name}: ${result.stderr.toString().trim()}`;
      if (current === "latest") {
        console.warn(`${message}; keeping latest`);
        continue;
      }
      throw new Error(message);
    }
  }

  const pattern = match[4] ? /(version\s*=\s*)"[^"]+"/ : /(=\s*)"[^"]+"/;
  lines[index] = line.replace(pattern, `$1"${version}"`);
  versions.delete(name);
}

if (versions.size) {
  throw new Error(
    `Missing template declarations: ${[...versions.keys()].join(", ")}`
  );
}
await Bun.write(templatePath, lines.join(""));
