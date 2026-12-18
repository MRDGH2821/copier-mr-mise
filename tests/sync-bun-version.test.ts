import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("syncs both package engines from the mise Bun pin", async () => {
  const root = await mkdtemp(join(tmpdir(), "sync-bun-"));
  try {
    for (const dir of ["src/scripts", ".config/mise", "template"]) {
      await mkdir(join(root, dir), { recursive: true });
    }
    const script = join(root, "src/scripts/sync-bun-version.ts");
    await cp(
      resolve(import.meta.dir, "../src/scripts/sync-bun-version.ts"),
      script
    );
    await writeFile(
      join(root, ".config/mise/config.toml"),
      '[tools]\nbun = "2.3.4"\n'
    );
    const original =
      '{"name":"{{ q000_project_name }}","engines":{"bun":"^1.0.0","node":">=20"}}';
    for (const path of ["package.json", "template/package.json.jinja"]) {
      await writeFile(join(root, path), original);
    }

    const result = Bun.spawnSync(["bun", script]);
    expect(result.exitCode).toBe(0);
    for (const path of ["package.json", "template/package.json.jinja"]) {
      expect(JSON.parse(await readFile(join(root, path), "utf8"))).toEqual({
        name: "{{ q000_project_name }}",
        engines: { bun: "^2.3.4", node: ">=20" }
      });
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
