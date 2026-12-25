import { expect, test } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { renderCopierProject, stageTemplate } from "./copier-helpers";

test("renders Typst tools and hooks only when enabled", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-typst-"));
  try {
    const source = await stageTemplate(root);

    for (const enabled of [false, true]) {
      const project = join(root, `typst-${enabled}`);
      renderCopierProject(source, project, [
        "q000_project_name=TypstCheck",
        `q004_use_typst=${enabled}`
      ]);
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
