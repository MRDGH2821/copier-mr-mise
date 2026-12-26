import { resolve } from "path";

const root = resolve(import.meta.dir, "../..");
const config: unknown = Bun.TOML.parse(
  await Bun.file(resolve(root, ".config/mise/config.toml")).text()
);
const version =
  typeof config === "object" &&
  config !== null &&
  "tools" in config &&
  typeof config.tools === "object" &&
  config.tools !== null &&
  "bun" in config.tools &&
  typeof config.tools.bun === "string"
    ? config.tools.bun
    : "";
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error("The mise Bun version must be a pinned version");
}

const rootPkgPath = resolve(root, "package.json");
const pkg = await Bun.file(rootPkgPath).json();
pkg.engines.bun = `^${version}`;
await Bun.write(rootPkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

const templatePath = resolve(root, "template/package.json.jinja");
const template = await Bun.file(templatePath).text();
const next = template.replace(
  /("engines"\s*:\s*\{\s*"bun"\s*:\s*")\^[^"]+(")/,
  `$1^${version}$2`
);
if (next === template) {
  throw new Error("Could not update Bun engine in template/package.json.jinja");
}
await Bun.write(templatePath, next);
