import { expect, test } from "bun:test";
import {
  chmod,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  writeFile
} from "node:fs/promises";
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

test("checks conditional exclusions with Jinja whitespace control", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-trimmed-exclude-"));
  try {
    const files = makeCleanFixture();
    files["copier.yml"] = files["copier.yml"].replace(
      "{% if not q001_use_docs %}docs/index.md{% endif %}",
      "{%- if not q001_use_docs -%}missing.md{%- endif -%}"
    );
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[exclude-path] conditional _exclude path missing under template/: `missing.md`"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports missing --no-deps in string-form Copier tasks", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-string-task-"));
  try {
    const files = makeCleanFixture();
    files["copier.yml"] = files["copier.yml"].replace(
      "_tasks:",
      "_tasks:\n  - mise  exec yq -- yq --version"
    );
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[mise-exec] copier.yml _tasks[0] missing --no-deps: mise  exec yq"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("checks mise exec split across shell continuation lines", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-continued-task-"));
  try {
    const files = makeCleanFixture();
    files["copier.yml"] = files["copier.yml"].replace(
      "  - command: mise exec --no-deps pypi:lic-cli -- lic",
      [
        "  - command: |",
        "      mise\\",
        "        exec yq -- yq --version",
        "      mise exec --no-deps\\",
        "        yq -- yq --version"
      ].join("\n")
    );
    await writeFiles(root, files);
    expect(
      (await checkDocs(root)).filter((f) => f.includes("[mise-exec]"))
    ).toEqual([
      "[mise-exec] copier.yml _tasks[0] missing --no-deps: mise  exec yq"
    ]);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports undocumented scalar Copier questions", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-scalar-question-"));
  try {
    const files = makeCleanFixture();
    files["copier.yml"] += "\nq002_author: Example\n";
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[copier-questions] missing from copier-options.md: `q002_author` (present in copier.yml)"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports stale table entries without code formatting", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-plain-row-"));
  try {
    const files = makeCleanFixture();
    files["docs/content/docs/reference/copier-options.md"] = files[
      "docs/content/docs/reference/copier-options.md"
    ].replace("| `q001_use_docs` | `bool` |", "| q999_stale | `bool` |");
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[copier-questions] stale in copier-options.md: `q999_stale` (not found in copier.yml)"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports unformatted stale exclusion paths", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-plain-exclude-"));
  try {
    const files = makeCleanFixture();
    files["docs/content/docs/reference/copier-options.md"] = files[
      "docs/content/docs/reference/copier-options.md"
    ].replace(
      "`docs/index.md` |",
      "`docs/index.md` and `stale.md`, stale2.md |"
    );
    await writeFiles(root, files);
    const findings = await checkDocs(root);
    expect(findings).toContain(
      "[copier-excludes] stale in copier-options.md: `stale.md` (not found in copier.yml _exclude)"
    );
    expect(findings).toContain(
      "[copier-excludes] stale in copier-options.md: `stale2.md` (not found in copier.yml _exclude)"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("rejects local Capa paths outside the template Capa directory", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-capa-path-"));
  try {
    const files = makeCleanFixture();
    files["template/.config/capa/config.yaml.jinja"] = files[
      "template/.config/capa/config.yaml.jinja"
    ].replace("./instructions/project.md", "../../../copier.yml");
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[capa-local-path] agents.base points outside template/.config/capa: ../../../copier.yml"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports a root-only scope that is also in the template", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-cog-scopes-"));
  try {
    const files = makeCleanFixture();
    files["template/cog.toml.jinja"] = files["template/cog.toml.jinja"].replace(
      'scopes = ["copier"]',
      'scopes = ["copier", "main"]'
    );
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[cog-scopes] `main` is documented as root-only but also exists in template/cog.toml.jinja"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports missing inventory sources instead of skipping those checks", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-missing-sources-"));
  try {
    const files = makeCleanFixture();
    delete files["template/.config/hk.pkl.jinja"];
    delete files["cog.toml"];
    delete files["template/cog.toml.jinja"];
    delete files["template/.config/capa/config.yaml.jinja"];
    await writeFiles(root, files);
    const findings = await checkDocs(root);
    expect(findings).toContain(
      "[hk-groups] missing source: `template/.config/hk.pkl.jinja`"
    );
    expect(findings).toContain("[cog-scopes] missing source: `cog.toml`");
    expect(findings).toContain(
      "[cog-scopes] missing source: `template/cog.toml.jinja`"
    );
    expect(findings).toContain(
      "[capa] missing source: `template/.config/capa/config.yaml.jinja`"
    );
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

test("reports a documented shared scope missing from the template", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-shared-scope-"));
  try {
    const files = makeCleanFixture();
    files["template/cog.toml.jinja"] = files["template/cog.toml.jinja"].replace(
      'scopes = ["copier"]',
      "scopes = []"
    );
    await writeFiles(root, files);
    expect(await checkDocs(root)).toContain(
      "[cog-scopes] shared scope `copier` is missing from template/cog.toml.jinja"
    );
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

test("reports undocumented mise file tasks under tasks/", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-file-tasks-"));
  try {
    const files = makeCleanFixture();
    files["template/.config/mise/tasks/cspell/refresh"] =
      "#!/usr/bin/env bun\n";
    files[".config/mise/tasks/cspell/refresh"] = "#!/usr/bin/env bun\n";
    await writeFiles(root, files);
    await chmod(
      join(root, "template/.config/mise/tasks/cspell/refresh"),
      0o755
    );
    await chmod(join(root, ".config/mise/tasks/cspell/refresh"), 0o755);
    const findings = await checkDocs(root);
    expect(findings).toContain(
      "[mise-tasks-generated] missing from tooling-and-tasks.md: `cspell:refresh` (present in template/.config/mise)"
    );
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

test("CLI reports multiple findings and exits 1", async () => {
  const root = await mkdtemp(join(tmpdir(), "check-docs-cli-"));
  try {
    const files = makeCleanFixture();
    files["copier.yml"] = files["copier.yml"]
      .replace("docs/index.md", "missing/file.md")
      .replace("mise exec --no-deps pypi:lic-cli", "mise exec pypi:lic-cli");
    files["src/scripts/check-docs.ts"] = await readFile(
      join(REPO_ROOT, "src/scripts/check-docs.ts"),
      "utf8"
    );
    files["src/scripts/mise-config-files.ts"] = await readFile(
      join(REPO_ROOT, "src/scripts/mise-config-files.ts"),
      "utf8"
    );
    await writeFiles(root, files);
    const result = Bun.spawnSync(["bun", "src/scripts/check-docs.ts"], {
      cwd: root,
      stdout: "pipe",
      stderr: "pipe"
    });
    expect(result.exitCode).toBe(1);
    const stderr = result.stderr.toString();
    expect(stderr).toContain("[exclude-path]");
    expect(stderr).toContain("[mise-exec]");
    expect(stderr).toContain("[copier-excludes]");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
