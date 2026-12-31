import { expect, test } from "bun:test";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";

import { checkDocs } from "../src/scripts/check-docs";

const REPO_ROOT = resolve(import.meta.dir, "..");

async function writeFiles(
  root: string,
  files: Record<string, string>
): Promise<void> {
  await Promise.all(
    Object.entries(files).map(async ([rel, content]) => {
      const fullPath = join(root, rel);
      await mkdir(dirname(fullPath), { recursive: true });
      await writeFile(fullPath, content, "utf8");
    })
  );
}

function makeCleanFixture(): Record<string, string> {
  return {
    "copier.yml": [
      "_exclude:",
      '  - ".DS_Store"',
      `  - "{% if not q001_use_docs %}docs/index.md{% endif %}"`,
      "_migrations:",
      "  - command: mise exec --no-deps yq -- yq -i . file.yaml",
      "    when: \"{{ _stage == 'before' }}\"",
      "_tasks:",
      "  - command: mise exec --no-deps pypi:lic-cli -- lic",
      "    when: \"{{ _copier_operation == 'copy' }}\"",
      "q000_project_name:",
      "  type: str",
      "q000_project_slug:",
      "  ask: false",
      "  type: str",
      "q001_use_docs:",
      "  type: bool"
    ].join("\n"),
    "template/docs/index.md.jinja": "# {{ q000_project_name }}\n",
    ".config/mise/config.toml": [
      "[tasks]",
      'check = "hk check && cog check"',
      'prepare = "bun install"',
      'custom = "echo hi"'
    ].join("\n"),
    "template/.config/mise/config.toml": [
      "[tasks]",
      'check = "hk check"',
      'prepare = "bun install"'
    ].join("\n"),
    "template/.config/mise/conf.d/starlight-docs.toml": [
      "[tasks]",
      'docs = "bun run docs:dev"'
    ].join("\n"),
    "template/.config/mise/conf.d/zensical-docs.toml": [
      "[tasks]",
      'docs = "zensical serve"'
    ].join("\n"),
    ".config/mise/conf.d/starlight-docs.toml": [
      "[tasks]",
      'docs = "bun run docs:dev"'
    ].join("\n"),
    "src/hk-hooks/MrHkHooks.pkl": [
      "all = new Mapping<String, Config.Step> {",
      '  ["check_placeholders"] = check_placeholders',
      "}"
    ].join("\n"),
    "template/.config/hk.pkl.jinja": [
      "local sorting = new Group {",
      "  steps {",
      '    ["keep-sorted"] = Builtins.keep_sorted',
      "  }",
      "}",
      "steps = new Mapping<String, Step | Group> {",
      '  ["sorting"] = sorting',
      "}"
    ].join("\n"),
    "cog.toml": 'scopes = ["copier", "main"]\n',
    "template/cog.toml.jinja": [
      "{% raw -%}",
      'scopes = ["copier"]',
      "{% endraw %}"
    ].join("\n"),
    "template/.config/capa/instructions/project.md": "# Project\n",
    "template/.config/capa/rules/commits.md": "# Commits\n",
    "template/.config/capa/rules/tooling.md": "# Tooling\n",
    "template/.config/capa/config.yaml.jinja": [
      "agents:",
      "  base:",
      "    path: ./instructions/project.md",
      "    type: local",
      "rules:",
      "  - id: commits",
      "    path: ./rules/commits.md",
      "    type: local",
      "servers:",
      "  - id: hk",
      "    type: mcp",
      "plugins:",
      "{% if q001_use_docs %}",
      "  - id: docs-plugin",
      "    type: github",
      "{% endif %}",
      "skills:",
      "  - id: cap-mgr",
      "    type: github"
    ].join("\n"),
    "docs/content/docs/reference/copier-options.md": [
      "## Template Questions",
      "",
      "| Option | Type |",
      "| :-- | :-- |",
      "| `q000_project_name` | `str` |",
      "| `q001_use_docs` | `bool` |",
      "",
      "## Conditional Exclusions (`_exclude`)",
      "",
      "| When | Paths |",
      "| :-- | :-- |",
      "| Always (no condition) | `.DS_Store` |",
      "| `q001_use_docs == true` | `docs/index.md` |"
    ].join("\n"),
    "docs/content/docs/reference/tooling-and-tasks.md": [
      "## Generated Project `mise` Tasks",
      "",
      "| Task | Command |",
      "| :-- | :-- |",
      "| `check` | `hk check` |",
      "| `prepare` | `bun install` |",
      "| `docs` | `zensical serve` or `bun run docs:dev` |",
      "",
      "## Maintainer `mise` Tasks (Template Repository Only)",
      "",
      "| Task | Command |",
      "| :-- | :-- |",
      "| `check` | `hk check && cog check` |",
      "| `custom` | `echo hi` |",
      "",
      "## `hk` Step Groups",
      "",
      "| Group | Steps |",
      "| :-- | :-- |",
      "| `sorting` | `keep-sorted` |",
      "",
      "## `mr-hk-hooks` Builtins",
      "",
      "| Step | Notes |",
      "| :-- | :-- |",
      "| `check_placeholders` | Checks placeholders |",
      "",
      "## Cocogitto (`cog.toml`)",
      "",
      "- **Valid scopes**: `copier`, `main` (root repository only)"
    ].join("\n"),
    "docs/content/docs/how-to/configure-capa-ai.md": [
      "### Rules",
      "",
      "| Rule | Source |",
      "| -- | -- |",
      "| `commits` | `./rules/commits.md` |",
      "| `tooling` | `./rules/tooling.md` |",
      "",
      "### MCP servers",
      "",
      "| Server | Command |",
      "| -- | -- |",
      "| `hk` | `hk` |",
      "",
      "### Plugins",
      "",
      "| Plugin | ID |",
      "| -- | -- |",
      "| `docs-plugin` | `docs-plugin` |",
      "",
      "### Skills",
      "",
      "| Skill | ID |",
      "| -- | -- |",
      "| `cap-mgr` | `cap-mgr` |"
    ].join("\n")
  };
}

test("real repository passes checkDocs cleanly", async () => {
  expect(await checkDocs(REPO_ROOT)).toEqual([]);
});

test("clean fixture passes including .jinja targets, ask: false, and policy-only rules", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-clean-"));
  try {
    await writeFiles(root, makeCleanFixture());
    expect(await checkDocs(root)).toEqual([]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports multi-finding drift across all invariant categories", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-drift-"));
  try {
    const files = makeCleanFixture();
    files["copier.yml"] = files["copier.yml"]
      .replace("docs/index.md", "missing/file.md")
      .replace("mise exec --no-deps pypi:lic-cli", "mise exec pypi:lic-cli");
    files["docs/content/docs/reference/copier-options.md"] = files[
      "docs/content/docs/reference/copier-options.md"
    ]
      .replace("| `q001_use_docs` | `bool` |", "| `q999_stale` | `bool` |")
      .replace("`docs/index.md`", "`stale/exclude.md`");
    files["docs/content/docs/reference/tooling-and-tasks.md"] = files[
      "docs/content/docs/reference/tooling-and-tasks.md"
    ]
      .replace("| `prepare` | `bun install` |", "| `ghost` | `bun run ghost` |")
      .replace("| `custom` | `echo hi` |", "")
      .replace("| `sorting` | `keep-sorted` |", "| `sorting` | `wrong-step` |")
      .replace("| `check_placeholders` | Checks placeholders |", "")
      .replace("`copier`, `main`", "`copier`");
    files["docs/content/docs/how-to/configure-capa-ai.md"] = files[
      "docs/content/docs/how-to/configure-capa-ai.md"
    ]
      .replace("| `tooling` | `./rules/tooling.md` |", "")
      .replace("| `hk` | `hk` |", "| `stale-mcp` | `stale` |")
      .replace("| `docs-plugin` | `docs-plugin` |", "")
      .replace(
        "| `cap-mgr` | `cap-mgr` |",
        "| `stale-skill` | `stale-skill` |"
      );
    files["template/.config/capa/config.yaml.jinja"] = files[
      "template/.config/capa/config.yaml.jinja"
    ].replace("./instructions/project.md", "./instructions/missing.md");

    await writeFiles(root, files);
    const findings = await checkDocs(root);

    expect(
      findings.some((f) =>
        f.includes("[exclude-path] conditional _exclude path missing")
      )
    ).toBe(true);
    expect(findings.some((f) => f.includes("[mise-exec]"))).toBe(true);
    expect(
      findings.some((f) =>
        f.includes("[copier-questions] missing from copier-options.md")
      )
    ).toBe(true);
    expect(
      findings.some((f) =>
        f.includes("[copier-questions] stale in copier-options.md")
      )
    ).toBe(true);
    expect(
      findings.some((f) =>
        f.includes("[copier-excludes] missing from copier-options.md")
      )
    ).toBe(true);
    expect(
      findings.some((f) =>
        f.includes("[copier-excludes] stale in copier-options.md")
      )
    ).toBe(true);
    expect(findings.some((f) => f.includes("[mise-tasks-generated]"))).toBe(
      true
    );
    expect(findings.some((f) => f.includes("[mise-tasks-maintainer]"))).toBe(
      true
    );
    expect(findings.some((f) => f.includes("[hk-group:sorting]"))).toBe(true);
    expect(findings.some((f) => f.includes("[mr-hk-hooks]"))).toBe(true);
    expect(findings.some((f) => f.includes("[cog-scopes]"))).toBe(true);
    expect(findings.some((f) => f.includes("[capa-local-path]"))).toBe(true);
    expect(findings.some((f) => f.includes("[capa-rules]"))).toBe(true);
    expect(findings.some((f) => f.includes("[capa-servers]"))).toBe(true);
    expect(findings.some((f) => f.includes("[capa-plugins]"))).toBe(true);
    expect(findings.some((f) => f.includes("[capa-skills]"))).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("CLI exits 0 on clean repo", () => {
  const result = Bun.spawnSync(["bun", "run", "check:docs"], {
    cwd: REPO_ROOT,
    stdout: "pipe",
    stderr: "pipe"
  });
  expect(result.exitCode).toBe(0);
});
