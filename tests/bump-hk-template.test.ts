import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("updates hk template tag pin and rejects invalid inputs", async () => {
  const root = await mkdtemp(join(tmpdir(), "bump-hk-template-"));
  try {
    await mkdir(join(root, "src/scripts"), { recursive: true });
    await mkdir(join(root, "template/.config"), { recursive: true });
    const script = join(root, "src/scripts/bump-hk-template.ts");
    const templatePath = join(root, "template/.config/hk.pkl.jinja");

    await cp(
      resolve(import.meta.dir, "../src/scripts/bump-hk-template.ts"),
      script
    );
    const original =
      'amends "hk:/Config.pkl"\nimport "hk:/git/github.com/MRDGH2821/copier-mr-mise@v0.35.4/src/hk-hooks/MrHkHooks.pkl"\n';
    await writeFile(templatePath, original);

    const invalid = Bun.spawnSync(["bun", script, "v1.2.3"]);
    expect(invalid.exitCode).not.toBe(0);
    expect(await readFile(templatePath, "utf8")).toBe(original);

    const valid = Bun.spawnSync(["bun", script, "1.2.3-alpha.1"]);
    expect(valid.exitCode).toBe(0);
    expect(await readFile(templatePath, "utf8")).toBe(
      'amends "hk:/Config.pkl"\nimport "hk:/git/github.com/MRDGH2821/copier-mr-mise@v1.2.3-alpha.1/src/hk-hooks/MrHkHooks.pkl"\n'
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
