import { expect, test } from "bun:test";
import { mkdtemp, readdir, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import {
  providers,
  renderCopierProject,
  stageTemplate
} from "./copier-helpers";

function workflowPath(ci: string, name: string) {
  if (ci === "github") return `.github/workflows/${name}`;
  if (ci === "gitlab") return `.gitlab/workflows/${name}`;
  return `.forgejo/workflows/${name}`;
}

async function exists(path: string) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

test("renders both docs engines across providers and keeps them mutually exclusive", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-docs-"));
  try {
    const source = await stageTemplate(root);
    const mise = Bun.TOML.parse(
      await readFile(
        resolve(import.meta.dir, "../.config/mise/config.toml"),
        "utf8"
      )
    ) as { tools: { bun: string } };
    const expectedBun = `^${mise.tools.bun}`;
    for (const ci of providers) {
      for (const engine of ["starlight", "zensical"] as const) {
        const project = join(root, `${ci}-${engine}`);
        renderCopierProject(source, project, [
          "q000_project_name=Docs Check",
          `q000_ci=${ci}`,
          "q001_use_docs=true",
          `q002_docs_engine=${engine}`
        ]);

        const pkg = JSON.parse(
          await readFile(join(project, "package.json"), "utf8")
        ) as Record<string, unknown>;
        expect(pkg.engines).toEqual({ bun: expectedBun });
        expect(await exists(join(project, "bun.lock"))).toBe(false);
        expect(await exists(join(project, "mise.lock"))).toBe(false);

        if (engine === "starlight") {
          const astro = await readFile(
            join(project, "astro.config.mjs"),
            "utf8"
          );
          expect(astro).toContain('srcDir: "./docs"');
          expect(astro).toContain('publicDir: "./docs/public"');
          expect(astro).toContain('outDir: "./dist"');
          expect(astro).toContain('site: "https://__FILL_ME_IN__"');
          expect(astro).toContain('base: "/docs-check"');
          expect(astro).toContain("starlight({");
          expect(
            await readFile(join(project, "docs/content.config.ts"), "utf8")
          ).toContain("docsLoader");
          expect(
            await readFile(join(project, "docs/content/docs/index.mdx"), "utf8")
          ).toContain('title: "Docs Check"');
          expect(await exists(join(project, "docs/public/favicon.svg"))).toBe(
            true
          );
          expect(await exists(join(project, "docs/assets"))).toBe(true);
          expect(await exists(join(project, "tsconfig.json"))).toBe(true);
          expect(
            await readFile(
              join(project, ".config/mise/conf.d/starlight-docs.toml"),
              "utf8"
            )
          ).toContain('docs = "bun run docs:dev"');
          expect(
            await readFile(
              join(project, ".config/mise/conf.d/starlight-docs.toml"),
              "utf8"
            )
          ).toContain('_.path = ["node_modules/.bin"]');
          const docsTest = await readFile(
            join(project, "tests/docs.test.ts"),
            "utf8"
          );
          expect(docsTest).toContain('const BASE_PATH = "/docs-check/";');
          expect(docsTest).toContain("Starlight docs");
          expect(pkg.type).toBe("module");
          expect(pkg.scripts).toEqual({
            astro: "astro",
            "docs:build": "astro build",
            "docs:dev": "astro dev",
            "docs:preview": "astro preview"
          });
          expect(pkg.dependencies).toEqual({
            "@astrojs/starlight": "^0.43.4",
            astro: "^7.3.6",
            sharp: "^0.35.3"
          });
          expect(pkg.overrides).toEqual({
            "css-select": "^7.0.0",
            "css-what": "^8.1.0",
            domutils: "^4.1.2"
          });
          const workflow = await readFile(
            join(project, workflowPath(ci, "starlight-docs.yml")),
            "utf8"
          );
          if (ci === "github") {
            expect(workflow).toContain("withastro/action");
            expect(workflow).toContain("build-cmd: bun run docs:build");
          } else if (ci === "gitlab") {
            expect(workflow).toContain("bun run docs:build");
            expect(workflow).toContain("publish: dist");
          } else {
            expect(workflow).toContain("git-pages/action");
            expect(workflow).toContain("source: dist/");
          }
          expect(
            await exists(join(project, workflowPath(ci, "zensical-docs.yml")))
          ).toBe(false);
          for (const absent of [
            "zensical.toml",
            "docs/src",
            ".config/mise/conf.d/zensical-docs.toml"
          ]) {
            expect(await exists(join(project, absent))).toBe(false);
          }
        } else {
          expect(await exists(join(project, "zensical.toml"))).toBe(true);
          expect(await exists(join(project, "docs/src/index.md"))).toBe(true);
          expect(
            await readFile(
              join(project, ".config/mise/conf.d/zensical-docs.toml"),
              "utf8"
            )
          ).toContain("zensical serve");
          const workflow = await readFile(
            join(project, workflowPath(ci, "zensical-docs.yml")),
            "utf8"
          );
          expect(workflow).toContain("zensical build --clean --strict");
          expect(
            await exists(join(project, workflowPath(ci, "starlight-docs.yml")))
          ).toBe(false);
          for (const absent of [
            "astro.config.mjs",
            "tsconfig.json",
            "docs/content.config.ts",
            "docs/content/docs",
            "docs/assets",
            "docs/public",
            "tests/docs.test.ts",
            ".config/mise/conf.d/starlight-docs.toml"
          ]) {
            expect(await exists(join(project, absent))).toBe(false);
          }
          expect(pkg.type).toBeUndefined();
          expect(pkg.scripts).toBeUndefined();
          expect(pkg.dependencies).toBeUndefined();
          expect(pkg.overrides).toBeUndefined();
        }
      }
    }
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 600_000);

test("defaults the docs engine to starlight", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-docs-default-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "default");
    renderCopierProject(source, project, [
      "q000_project_name=Default Docs",
      "q000_ci=github",
      "q001_use_docs=true"
    ]);
    expect(await exists(join(project, "astro.config.mjs"))).toBe(true);
    expect(await exists(join(project, "zensical.toml"))).toBe(false);
    expect(
      await exists(join(project, ".github/workflows/starlight-docs.yml"))
    ).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("omits all docs files when q001_use_docs is disabled", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-docs-off-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "off");
    renderCopierProject(source, project, [
      "q000_project_name=No Docs",
      "q000_ci=github",
      "q001_use_docs=false",
      "q002_docs_engine=starlight"
    ]);
    for (const absent of [
      "astro.config.mjs",
      "tsconfig.json",
      "zensical.toml",
      "docs/src",
      "docs/content.config.ts",
      "docs/content/docs",
      "docs/assets",
      "docs/public",
      "tests/docs.test.ts",
      ".config/mise/conf.d/starlight-docs.toml",
      ".config/mise/conf.d/zensical-docs.toml",
      ".github/workflows/starlight-docs.yml",
      ".github/workflows/zensical-docs.yml"
    ]) {
      expect(await exists(join(project, absent))).toBe(false);
    }
    const pkg = JSON.parse(
      await readFile(join(project, "package.json"), "utf8")
    ) as Record<string, unknown>;
    expect(pkg.type).toBeUndefined();
    expect(pkg.scripts).toBeUndefined();
    expect(pkg.dependencies).toBeUndefined();
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("template ships no lockfiles", async () => {
  const lockfiles: string[] = [];

  async function walk(dir: string) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(path);
      } else if (
        entry.name === "bun.lock" ||
        entry.name === "mise.lock" ||
        entry.name.endsWith(".lock")
      ) {
        lockfiles.push(path);
      }
    }
  }

  await walk(resolve(import.meta.dir, "../template"));
  expect(lockfiles).toEqual([]);
});
