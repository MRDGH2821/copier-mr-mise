import { readdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

type ToolSpec = string | { version: string };

async function listMiseConfigs(
  dir: string,
  includeJinja = false
): Promise<string[]> {
  const files = [join(dir, "config.toml")];
  const confDir = join(dir, "conf.d");
  try {
    const entries = await readdir(confDir, { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (
        entry.isFile() &&
        (entry.name.endsWith(".toml") ||
          (includeJinja && entry.name.endsWith(".toml.jinja")))
      ) {
        files.push(join(confDir, entry.name));
      }
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  return files;
}

const check = process.argv.slice(2).includes("--check");
const root = resolve(import.meta.dir, "../..");
const versions = new Map<string, string>();

for (const file of await listMiseConfigs(resolve(root, ".config/mise"))) {
  const config = Bun.TOML.parse(await Bun.file(file).text()) as {
    tools?: Record<string, ToolSpec>;
  };
  for (const [name, spec] of Object.entries(config.tools ?? {})) {
    const version = typeof spec === "string" ? spec : spec.version;
    if (version !== "latest") versions.set(name, version);
  }
}

const missing = new Set(versions.keys());
const outdated: string[] = [];
const templateFiles = await listMiseConfigs(
  resolve(root, "template/.config/mise"),
  true
);

for (const templatePath of templateFiles) {
  const lines = (await Bun.file(templatePath).text()).split(/(?<=\n)/);
  let inTools = false;
  let changed = false;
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
      /^(?:"([^"]+)"|([A-Za-z0-9_-]+))\s*=\s*(?:"([^"]+)"|\{[^}]*\bversion\s*=\s*"([^"]+)"[^}]*\})/
    );
    if (!match) {
      if (line.trim() && !/^\s*(?:#|\{%)/.test(line)) {
        throw new Error(
          `Unsupported template tool declaration: ${line.trim()}`
        );
      }
      continue;
    }
    const name = match[1] ?? match[2];
    if (seen.has(name)) {
      throw new Error(`Duplicate template declaration for ${name}`);
    }
    seen.add(name);
    const current = match[3] ?? match[4];
    missing.delete(name);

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

    if (current !== version) {
      outdated.push(
        `${relative(root, templatePath)}: ${name} ${current} -> ${version}`
      );
      if (!check) {
        const pattern = match[4]
          ? /(\bversion\s*=\s*)"[^"]+"/
          : /(=\s*)"[^"]+"/;
        lines[index] = line.replace(pattern, `$1"${version}"`);
        changed = true;
      }
    }
  }

  if (!check && changed) {
    await Bun.write(templatePath, lines.join(""));
  }
}

if (missing.size) {
  throw new Error(`Missing template declarations: ${[...missing].join(", ")}`);
}

if (check && outdated.length) {
  console.error("Outdated template mise pins:");
  for (const entry of outdated) {
    console.error(`  ${entry}`);
  }
  console.error("Run `mise run sync:mise` to update.");
  process.exit(1);
}
