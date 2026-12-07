import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("updates plugin manifest version and rejects invalid versions", async () => {
  const root = await mkdtemp(join(tmpdir(), "bump-plugin-"));
  try {
    await mkdir(join(root, "src/scripts"), { recursive: true });
    await mkdir(join(root, "plugins/copier-mr-mise"), { recursive: true });
    const script = join(root, "src/scripts/bump-plugin.ts");
    const manifestPath = join(root, "plugins/copier-mr-mise/plugin.json");

    await cp(resolve(import.meta.dir, "../src/scripts/bump-plugin.ts"), script);
    const original = {
      $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
      license: "MIT",
      name: "copier-mr-mise",
      version: "0.33.0"
    };
    await writeFile(manifestPath, `${JSON.stringify(original, null, 2)}\n`);

    const invalid = Bun.spawnSync(["bun", script, "v1.2.3"]);
    expect(invalid.exitCode).not.toBe(0);
    expect(JSON.parse(await readFile(manifestPath, "utf8"))).toEqual(original);

    const valid = Bun.spawnSync(["bun", script, "1.2.3-alpha.1"]);
    expect(valid.exitCode).toBe(0);
    expect(JSON.parse(await readFile(manifestPath, "utf8"))).toEqual({
      ...original,
      version: "1.2.3-alpha.1"
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
