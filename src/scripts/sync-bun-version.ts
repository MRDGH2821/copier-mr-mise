import { resolve } from "path";

const root = resolve(import.meta.dir, "../..");
const config = Bun.TOML.parse(
  await Bun.file(resolve(root, ".config/mise/config.toml")).text()
) as { tools: { bun: string } };
const version = config.tools.bun;
if (!/^\d+\.\d+\.\d+$/.test(version)) {
  throw new Error("The mise Bun version must be a pinned version");
}

for (const path of ["package.json", "template/package.json.jinja"]) {
  const file = Bun.file(resolve(root, path));
  const pkg = await file.json();
  pkg.engines.bun = `^${version}`;
  await Bun.write(file, `${JSON.stringify(pkg, null, 2)}\n`);
}
