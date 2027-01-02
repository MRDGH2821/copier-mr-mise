import { expect, test } from "bun:test";
import { constants } from "node:fs";
import {
  cp,
  mkdtemp,
  readdir,
  readFile,
  rm,
  stat,
  writeFile
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import {
  asRecord,
  envWithoutGit,
  isRecord,
  providers,
  renderCopierProject,
  stageTemplate
} from "./copier-helpers";

test("builds a generated Starlight site before and after its first Docs version", async () => {
  const root = await mkdtemp(join(tmpdir(), "copier-docs-build-"));
  try {
    const source = await stageTemplate(root);
    const project = join(root, "project");
    renderCopierProject(source, project, [
      "q000_project_name=Docs Check",
      "q001_use_docs=true",
      "q002_docs_engine=starlight"
    ]);
    await cp(
      resolve(import.meta.dir, "../node_modules"),
      join(project, "node_modules"),
      {
        recursive: true,
        mode: constants.COPYFILE_FICLONE,
        verbatimSymlinks: true
      }
    );
    const configPath = join(project, "astro.config.mjs");
    const config = await readFile(configPath, "utf8");
    const build = () => {
      const result = Bun.spawnSync([process.execPath, "run", "docs:build"], {
        cwd: project,
        env: envWithoutGit(),
        stdout: "pipe",
        stderr: "pipe"
      });
      expect(
        result.exitCode,
        result.stdout.toString() + result.stderr.toString()
      ).toBe(0);
    };
    build();
    expect(await exists(join(project, "dist/index.html"))).toBe(true);

    await writeFile(
      configPath,
      config.replace(
        "const versions = [];",
        'const versions = [{ slug: "0.1.0", label: "v0.1.0" }];'
      )
    );
    build();
    expect(await exists(join(project, "dist/0.1.0/index.html"))).toBe(true);
    expect(
      await exists(join(project, "docs/content/versions/0.1.0.json"))
    ).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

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
    const mise = asRecord(
      Bun.TOML.parse(
        await readFile(
          resolve(import.meta.dir, "../.config/mise/config.toml"),
          "utf8"
        )
      ),
      "mise config"
    );
    const miseTools = asRecord(mise.tools, "mise.tools");
    const expectedBun = `^${String(miseTools.bun)}`;
    const cases = providers.flatMap((ci) =>
      (["starlight", "zensical"] as const).map((engine) => ({ ci, engine }))
    );
    await Promise.all(
      cases.map(async ({ ci, engine }) => {
        const project = join(root, `${ci}-${engine}`);
        renderCopierProject(source, project, [
          "q000_project_name=Docs Check",
          `q000_ci=${ci}`,
          "q001_use_docs=true",
          `q002_docs_engine=${engine}`
        ]);

        const [pkgText, hasBunLock, hasMiseLock] = await Promise.all([
          readFile(join(project, "package.json"), "utf8"),
          exists(join(project, "bun.lock")),
          exists(join(project, "mise.lock"))
        ]);
        const pkg = asRecord(JSON.parse(pkgText), "package.json");
        expect(pkg.engines).toEqual({ bun: expectedBun });
        expect(hasBunLock).toBe(false);
        expect(hasMiseLock).toBe(false);

        if (engine === "starlight") {
          const [
            astro,
            contentConfig,
            indexMdx,
            hasFavicon,
            hasAssets,
            hasTsconfig,
            starlightMise,
            docsTest,
            workflow,
            hasZensicalWorkflow,
            ...absentFlags
          ] = await Promise.all([
            readFile(join(project, "astro.config.mjs"), "utf8"),
            readFile(join(project, "docs/content.config.ts"), "utf8"),
            readFile(join(project, "docs/content/docs/index.mdx"), "utf8"),
            exists(join(project, "docs/public/favicon.svg")),
            exists(join(project, "docs/assets")),
            exists(join(project, "tsconfig.json")),
            readFile(
              join(project, ".config/mise/conf.d/starlight-docs.toml"),
              "utf8"
            ),
            readFile(join(project, "tests/docs.test.ts"), "utf8"),
            readFile(
              join(project, workflowPath(ci, "starlight-docs.yml")),
              "utf8"
            ),
            exists(join(project, workflowPath(ci, "zensical-docs.yml"))),
            ...[
              "zensical.toml",
              "docs/src",
              ".config/mise/conf.d/zensical-docs.toml"
            ].map((absent) => exists(join(project, absent)))
          ]);
          expect(astro).toContain('srcDir: "./docs"');
          expect(astro).toContain('publicDir: "./docs/public"');
          expect(astro).toContain('outDir: "./dist"');
          expect(astro).toContain('site: "https://__FILL_ME_IN__"');
          expect(astro).toContain('base: "/docs-check"');
          expect(astro).toContain("starlight({");
          expect(astro).toContain("starlight-versions");
          expect(astro).toContain("const versions = []");
          expect(contentConfig).toContain("docsLoader");
          expect(contentConfig).toContain("docsVersionsLoader");
          expect(indexMdx).toContain('title: "Docs Check"');
          expect(hasFavicon).toBe(true);
          expect(hasAssets).toBe(true);
          expect(hasTsconfig).toBe(true);
          expect(starlightMise).toContain('docs = "bun run docs:dev"');
          expect(starlightMise).toContain('_.path = ["node_modules/.bin"]');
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
            sharp: "^0.35.3",
            "starlight-versions": "^0.10.2"
          });
          expect(pkg.overrides).toEqual({
            "css-select": "^7.0.0",
            "css-what": "^8.1.0",
            domutils: "^4.1.2"
          });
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
          const doc = asRecord(Bun.YAML.parse(workflow), `${ci}-starlight`);
          const expectedStarlightPaths =
            ci === "gitlab"
              ? [
                  ".gitlab/workflows/starlight-docs.yml",
                  "astro.config.mjs",
                  "bun.lock",
                  "docs/assets/**/*",
                  "docs/content/**/*",
                  "docs/content.config.ts",
                  "docs/public/**/*",
                  "package.json",
                  "tsconfig.json"
                ]
              : [
                  `.${ci}/workflows/starlight-docs.yml`,
                  "astro.config.mjs",
                  "bun.lock",
                  "docs/assets/**",
                  "docs/content.config.ts",
                  "docs/content/**",
                  "docs/public/**",
                  "package.json",
                  "tsconfig.json"
                ];
          if (ci === "gitlab") {
            const docsBuild = asRecord(doc["docs-build"], "docs-build");
            const rules = Array.isArray(docsBuild.rules)
              ? docsBuild.rules.filter(isRecord)
              : [];
            expect(rules.map((r) => r.changes)).toEqual([
              expectedStarlightPaths,
              expectedStarlightPaths
            ]);
            const pages = asRecord(doc.pages, "pages");
            const pageRules = Array.isArray(pages.rules)
              ? pages.rules.filter(isRecord)
              : [];
            expect(pageRules.map((r) => r.changes)).toEqual([
              expectedStarlightPaths
            ]);
          } else {
            const onBlock = asRecord(doc.on, `${ci}.on`);
            expect(asRecord(onBlock.pull_request).paths).toEqual(
              expectedStarlightPaths
            );
            expect(asRecord(onBlock.push).paths).toEqual(
              expectedStarlightPaths
            );
          }
          expect(hasZensicalWorkflow).toBe(false);
          for (const flag of absentFlags) {
            expect(flag).toBe(false);
          }
        } else {
          const [
            hasZensicalToml,
            hasZensicalIndex,
            zensicalMise,
            workflow,
            hasStarlightWorkflow,
            ...absentFlags
          ] = await Promise.all([
            exists(join(project, "zensical.toml")),
            exists(join(project, "docs/src/index.md")),
            readFile(
              join(project, ".config/mise/conf.d/zensical-docs.toml"),
              "utf8"
            ),
            readFile(
              join(project, workflowPath(ci, "zensical-docs.yml")),
              "utf8"
            ),
            exists(join(project, workflowPath(ci, "starlight-docs.yml"))),
            ...[
              "astro.config.mjs",
              "tsconfig.json",
              "docs/content.config.ts",
              "docs/content/docs",
              "docs/assets",
              "docs/public",
              "tests/docs.test.ts",
              ".config/mise/conf.d/starlight-docs.toml"
            ].map((absent) => exists(join(project, absent)))
          ]);
          expect(hasZensicalToml).toBe(true);
          expect(hasZensicalIndex).toBe(true);
          expect(zensicalMise).toContain("zensical serve");
          expect(workflow).toContain("zensical build --clean --strict");
          expect(workflow).not.toContain("mise.lock");
          const zDoc = asRecord(Bun.YAML.parse(workflow), `${ci}-zensical`);
          const expectedZensicalPaths =
            ci === "gitlab"
              ? [
                  ".gitlab/workflows/zensical-docs.yml",
                  "docs/src/**/*",
                  "zensical.toml"
                ]
              : [
                  `.${ci}/workflows/zensical-docs.yml`,
                  "docs/src/**",
                  "zensical.toml"
                ];
          if (ci === "gitlab") {
            const docsBuild = asRecord(zDoc["docs-build"], "docs-build");
            const rules = Array.isArray(docsBuild.rules)
              ? docsBuild.rules.filter(isRecord)
              : [];
            expect(rules.map((r) => r.changes)).toEqual([
              expectedZensicalPaths,
              expectedZensicalPaths
            ]);
            const pages = asRecord(zDoc.pages, "pages");
            const pageRules = Array.isArray(pages.rules)
              ? pages.rules.filter(isRecord)
              : [];
            expect(pageRules.map((r) => r.changes)).toEqual([
              expectedZensicalPaths
            ]);
          } else {
            const onBlock = asRecord(zDoc.on, `${ci}.on`);
            expect(asRecord(onBlock.pull_request).paths).toEqual(
              expectedZensicalPaths
            );
            expect(asRecord(onBlock.push).paths).toEqual(expectedZensicalPaths);
          }
          expect(hasStarlightWorkflow).toBe(false);
          for (const flag of absentFlags) {
            expect(flag).toBe(false);
          }
          expect(pkg.type).toBeUndefined();
          expect(pkg.scripts).toBeUndefined();
          expect(pkg.dependencies).toBeUndefined();
          expect(pkg.overrides).toBeUndefined();
        }
      })
    );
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
    const absentFlags = await Promise.all(
      [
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
      ].map((absent) => exists(join(project, absent)))
    );
    for (const flag of absentFlags) {
      expect(flag).toBe(false);
    }
    const pkg = asRecord(
      JSON.parse(await readFile(join(project, "package.json"), "utf8")),
      "package.json"
    );
    expect(pkg.type).toBeUndefined();
    expect(pkg.scripts).toBeUndefined();
    expect(pkg.dependencies).toBeUndefined();
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 120_000);

test("repo-root starlight-docs workflow excludes .config and mise lockfile paths", async () => {
  const workflowPathRel = ".github/workflows/starlight-docs.yml";
  const workflow = await readFile(
    resolve(import.meta.dir, "..", workflowPathRel),
    "utf8"
  );
  expect(workflow).not.toContain(".config/");
  expect(workflow).not.toContain("mise.lock");
  const doc = asRecord(Bun.YAML.parse(workflow), workflowPathRel);
  const onBlock = asRecord(doc.on, `${workflowPathRel}.on`);
  const expectedPaths = [
    workflowPathRel,
    "astro.config.mjs",
    "bun.lock",
    "docs/assets/**",
    "docs/content.config.ts",
    "docs/content/**",
    "docs/public/**",
    "package.json",
    "tsconfig.json"
  ];
  expect(asRecord(onBlock.pull_request).paths).toEqual(expectedPaths);
  expect(asRecord(onBlock.push).paths).toEqual(expectedPaths);
});

test("template ships no lockfiles", async () => {
  const lockfiles: string[] = [];

  async function walk(dir: string): Promise<void> {
    const entries = await readdir(dir, { withFileTypes: true });
    await Promise.all(
      entries.map(async (entry) => {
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
      })
    );
  }

  await walk(resolve(import.meta.dir, "../template"));
  expect(lockfiles).toEqual([]);
});
