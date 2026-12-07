import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

test("renders Typst tools and hooks only when enabled", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-typst-"));
  const source = join(root, "source");
  try {
    await mkdir(source);
    await cp(
      resolve(import.meta.dir, "../copier.yml"),
      join(source, "copier.yml")
    );
    await cp(
      resolve(import.meta.dir, "../template"),
      join(source, "template"),
      {
        recursive: true
      }
    );

    for (const enabled of [false, true]) {
      const project = join(root, `typst-${enabled}`);
      const result = Bun.spawnSync([
        "uvx",
        "--from",
        "copier",
        "copier",
        "copy",
        "--defaults",
        "--skip-tasks",
        "--data",
        "project_name=TypstCheck",
        "--data",
        `use_typst=${enabled}`,
        source,
        project
      ]);
      expect(result.exitCode, result.stderr.toString()).toBe(0);
      const config = Bun.TOML.parse(
        await readFile(join(project, ".config/mise/config.toml"), "utf8")
      ) as { tools: Record<string, string> };
      const typstConfigPath = join(project, ".config/mise/conf.d/typst.toml");
      expect(await Bun.file(typstConfigPath).exists()).toBe(enabled);
      const typstConfig = enabled
        ? (Bun.TOML.parse(await readFile(typstConfigPath, "utf8")) as {
            tools: Record<string, string>;
          })
        : { tools: {} };
      const hooks = await readFile(join(project, ".config/hk.pkl"), "utf8");
      for (const tool of ["typst", "tinymist", "typstyle"]) {
        expect(tool in config.tools).toBe(false);
        expect(tool in typstConfig.tools).toBe(enabled);
      }
      for (const builtin of ["tinymist", "typstyle"]) {
        expect(hooks.includes(`Builtins.${builtin}`)).toBe(enabled);
      }
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);
