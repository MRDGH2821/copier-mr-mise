import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("syncs both package engines from the mise Bun pin", async () => {
  const root = await mkdtemp(join(tmpdir(), "sync-bun-"));
  try {
    await Promise.all(
      ["src/scripts", ".config/mise", "template"].map((dir) =>
        mkdir(join(root, dir), { recursive: true })
      )
    );
    const script = join(root, "src/scripts/sync-bun-version.ts");
    await cp(
      resolve(import.meta.dir, "../src/scripts/sync-bun-version.ts"),
      script
    );
    await writeFile(
      join(root, ".config/mise/config.toml"),
      '[tools]\nbun = "2.3.4"\n'
    );
    await writeFile(
      join(root, "package.json"),
      '{"name":"{{ q000_project_name }}","engines":{"bun":"^1.0.0","node":">=20"}}'
    );
    const template = [
      "{",
      '  "name": "{{ q000_project_name }}",',
      "{% if q001_use_docs %}",
      '  "scripts": {},',
      "{% endif %}",
      '  "engines": {',
      '    "bun": "^1.0.0"',
      "  },",
      '  "engineStrict": true',
      "}",
      ""
    ].join("\n");
    await writeFile(join(root, "template/package.json.jinja"), template);

    const result = Bun.spawnSync(["bun", script]);
    expect(result.exitCode).toBe(0);
    expect(
      JSON.parse(await readFile(join(root, "package.json"), "utf8"))
    ).toEqual({
      name: "{{ q000_project_name }}",
      engines: { bun: "^2.3.4", node: ">=20" }
    });
    expect(
      await readFile(join(root, "template/package.json.jinja"), "utf8")
    ).toBe(template.replace('"bun": "^1.0.0"', '"bun": "^2.3.4"'));
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
