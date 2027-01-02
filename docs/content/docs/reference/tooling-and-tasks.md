---
description: Reference for mise tasks, hk step groups, Git hooks, custom mr-hk-hooks builtins, the agent plugin, and Cocogitto.
title: Tools, Tasks, and Hooks
---

Generated projects and this template repository share some tasks but not all. This page lists the `mise` tasks a generated project receives first, then the tasks that exist only in the template repository, then the `hk` groups, Git hooks, custom builtins, agent plugin, and Cocogitto configuration.

Task definitions live in `.config/mise/config.toml` (both this repository and `template/`) and in `.config/mise/conf.d/*.toml` (optional stack overrides).

## Generated Project `mise` Tasks

These are the tasks a generated project exposes. They come from `template/.config/mise/config.toml` and the optional `template/.config/mise/conf.d/*.toml` files.

| Task                   | Command                                    | Notes                                                                                                                                                                                                                                                                                                    |
| :--------------------- | :----------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check`                | `hk check --all --quiet`, then `cog check` | Runs every `hk` group and validates commit messages with Cocogitto. Defined in `.config/mise/config.toml`.                                                                                                                                                                                               |
| `cspell:refresh`       | `.config/mise/tasks/cspell/refresh`        | File task (`bun`) that scans the repository with `cspell` against an empty `words` list, sorts entries case- and accent-insensitively, and updates the target config (default `.config/cspell.yaml`). Accepts `--filenames` to check non-gitignored repo paths and an optional `[config]` path argument. |
| `format` (alias `fmt`) | `hk fix --all --quiet`                     | Applies `hk` fixers across the project. `mise run fmt` is the alias.                                                                                                                                                                                                                                     |
| `prepare`              | `bun install` (interactive)                | Installs Bun dependencies. `q010_use_ai` does not change `prepare`; run `mise run ai-setup` separately when needed.                                                                                                                                                                                      |
| `prepare-ci`           | `bun ci`                                   | Installs dependencies from the committed lockfile in CI mode. Generated projects create `bun.lock` by running `mise run prepare`; commit it before CI.                                                                                                                                                   |
| `ai-setup`             | `capa install --yes`                       | Optional: requires `q010_use_ai`. Defined in `.config/mise/conf.d/ai.toml`; installs or refreshes agent skills and MCP configuration. It also runs from the `postinstall` hook.                                                                                                                          |
| `docs`                 | `zensical serve` or `bun run docs:dev`     | Optional: requires `q001_use_docs`. Defined in `.config/mise/conf.d/zensical-docs.toml` or `starlight-docs.toml`; serves the Docs site with live reload.                                                                                                                                                 |

Generated projects do not define `bump`, `test`, `diff:template`, `pkl:*`, `sync:mise`, or `update-ci-refs`; those are maintainer tasks in the next section.

## Maintainer `mise` Tasks (Template Repository Only)

These tasks exist only in this repository's `.config/mise/config.toml`; generated projects do not get them. `cspell:refresh`, `prepare`, `prepare-ci`, and `format`/`fmt` have the same definitions here and in generated projects, so they are listed under Generated Project Tasks.

| Task                              | Command                                                                                                                                       | Notes                                                                                                                                                                                                                                                                                         |
| :-------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bump`                            | `mise up --bump`, `mise lock --upgrade`, then `sync:mise`                                                                                     | Bumps pinned mise tools, upgrades `.config/mise/mise.lock`, and syncs template pins.                                                                                                                                                                                                          |
| `check`                           | `mise run pkl:gen && git diff --exit-code -- src/hk-hooks/MrHkHooks.pkl`, then `mise run pkl:test`, `hk check --all --quiet`, and `cog check` | Generated-project `check` plus a Pkl generation gate and builtin tests.                                                                                                                                                                                                                       |
| `diff:template`                   | `bun run diff:template`                                                                                                                       | Lists files unique to either tree and matching files that differ; exits with status `1` when differences exist.                                                                                                                                                                               |
| `pkl:dist` (depends on `pkl:gen`) | `pkl project package src/hk-hooks`                                                                                                            | Packages the `mr-hk-hooks` Pkl project.                                                                                                                                                                                                                                                       |
| `pkl:gen`                         | `bun run pkl:gen`                                                                                                                             | Regenerates `src/hk-hooks/MrHkHooks.pkl`.                                                                                                                                                                                                                                                     |
| `pkl:test`                        | Copies `src/hk-hooks/` to a temporary directory and runs `hk test --cd` there                                                                 | Tests the builtin Pkl steps against fixtures and removes the temporary directory.                                                                                                                                                                                                             |
| `sync:mise`                       | `bun run sync:mise`                                                                                                                           | Syncs root and template mise pins: root pins for shared tools, resolved latest versions for template-only tools and `latest` requests. `mise run sync:mise --check` verifies pins without writing files.                                                                                      |
| `test`                            | `bun run test`                                                                                                                                | Runs Bun tests, including Copier rendering and Capa configuration tests.                                                                                                                                                                                                                      |
| `update-ci-refs` (alias `uci`)    | `refpinner update --write`                                                                                                                    | Updates pinned CI action SHAs and container image digests in root and `template/` workflows using task-scoped `github:MRDGH2821/refpinner` (`latest`, locked at `0.3.0` in `.config/mise/mise.lock`). Defaults to `--minor` updates and requires network access; pass extra flags after `--`. |

## `hk` Step Groups

Generated projects load `.config/hk.pkl.jinja`, which renders to `.config/hk.pkl` at copy time. It imports `src/hk-hooks/MrHkHooks.pkl` at a pinned `v*` Git tag via `hk:/git/`; this repository imports its local `src/hk-hooks/MrHkHooks.pkl` instead. The table lists the groups defined in `template/.config/hk.pkl.jinja`.

| Group               | Steps                                                                                                                                                                                                                                                    | Enabled when                                         |
| :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------- |
| `sorting`           | `keep-sorted`, `cspell-sort`, `jscpd-sort`, `key-sort`, `toml-sort`, `gitignore-tidy`                                                                                                                                                                    | Always                                               |
| `config-files`      | `hk-validate`, `pkl`, `pkl-format`, `tombi-format`, `tombi` (depends on `tombi-format`), `ryl` (depends on `ryl-format`), `ryl-format`                                                                                                                   | Always                                               |
| `python`            | `ruff` (depends on `ruff-format`), `ruff-format`, `ty`, `uv_lock`                                                                                                                                                                                        | `q005_use_python`                                    |
| `rust`              | `cargo_fmt`, `cargo_check` (depends on `cargo_fmt`), `cargo_clippy` (depends on `cargo_check`), `cargo_test`                                                                                                                                             | `q005_use_rust`                                      |
| `typst`             | `tinymist` (depends on `typstyle`), `typstyle`                                                                                                                                                                                                           | `q004_use_typst`                                     |
| `typescript`        | `bun-check`, `bun-test`, `bun-lint`                                                                                                                                                                                                                      | Always                                               |
| `text-style`        | `trailing-whitespace`, `mixed-line-ending`, `editorconfig-checker`, `fix-smart-quotes`                                                                                                                                                                   | Always                                               |
| `markdown`          | `rumdl-format`, `rumdl` (depends on `rumdl-format`), `ryl-markdown-format`, `ryl-markdown` (depends on `ryl-markdown-format`), `sort-markdown-tables`, `design.md`                                                                                       | Always; `design.md` only with `q010_use_taste_skill` |
| `repository-checks` | `check-added-large-files`, `check-case-conflict`, `check-executables-have-shebangs`, `check-merge-conflict`, `check-portable-filenames`, `check-shebang-scripts-are-executable`, `check-symlinks`, `destroyed-symlinks`, `check-placeholders`, `ls-lint` | Always                                               |
| `secrets`           | `betterleaks`, `detect-private-key`                                                                                                                                                                                                                      | Always                                               |
| `spelling`          | `cspell`, `typos`                                                                                                                                                                                                                                        | Always                                               |
| `formatting`        | `bun-fmt`                                                                                                                                                                                                                                                | Always                                               |

Steps with a `depends` entry wait for the named step before running. The optional stack groups are omitted from the generated `hk` configuration when their option is `false`.

When `q001_use_docs` and `q002_docs_engine == 'starlight'` are selected, `template/.config/hk.pkl.jinja` also adds `docs/content/docs/[0-9]*/**` to `check-placeholders`'s `exclude` list so frozen Docs versions can keep historical placeholder examples. In the `config-files` group, `ryl` enforces the `sequence-ordering` rules in `.config/ryl.toml` for configured YAML lists.

### Top-level `newlines` step

`newlines` is a top-level step, not a group:

```pkl
["newlines"] = (Builtins.newlines) { exclusive = true }
```

It enforces a single newline at the end of each file. Because it is declared with `exclusive = true`, `hk` runs it after earlier steps and blocks later steps until it finishes, so it is not bundled with any group.

### Maintainer-only `template_checks` group

This repository's root `.config/hk.pkl` adds a `template_checks` group that generated projects do not receive:

- `check-docs` — read-only step running `bun run check:docs` (`src/scripts/check-docs.ts`) once per invocation to verify Copier options/exclusions, `mise exec --no-deps`, `mise` tasks, `mr-hk-hooks` builtins, `hk` step groups, `cog.toml` scopes, and template Capa inventories against the Docs site.
- `sync-pins` — runs `bun run sync:mise --check` (fix runs `bun run sync:mise`) when root or template `mise` configs change.

## Git Hooks

| Hook         | Steps                                                                  | Notes                                                                                                                                                                                                                             |
| :----------- | :--------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | `no-commit-to-branch`                                                  | Blocks direct commits to protected branches (`main` and `master` by default).                                                                                                                                                     |
| `pre-push`   | `no-commit-to-branch`                                                  | Applies the same protected-branch check when pushing.                                                                                                                                                                             |
| `commit-msg` | `check-conventional-commit`, `cocogitto-commit-msg`, `cspell`, `typos` | Validates Conventional Commits, runs Cocogitto's commit-message check, and checks spelling in the commit message. The `cspell` here is the commit-message variant, distinct from the `cspell` file check in the `spelling` group. |

## `mr-hk-hooks` Builtins

`src/hk-hooks/` defines the `mr-hk-hooks` Pkl package (`PklProject`, `MrHkHooks.pkl`, and `builtins/*.pkl`). It provides the seven custom `hk` steps below, shared between this repository and generated projects. All other steps in the groups are `hk` builtins.

| Step                   | What it does                                                                                                                                  | Files and notes                                                                                                                                                                                                                                                                                                                                |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `check_placeholders`   | Fails when a scanned file contains leftover placeholder markers: an angle-bracket placeholder, `CHANGEME`, a fill-me-in token, or `NOCOMMIT`. | Scans text files with `grep -EIn`; excludes `.config/cspell.json`, `.config/cspell.yaml` (when present), `.config/hk.pkl`, `src/hk-hooks/**`, and `template/**` so marker examples in those files do not trip it. The exact marker list is in `src/hk-hooks/builtins/check_placeholders.pkl`. Category: Misc.                                  |
| `cspell_sort`          | Sorts the `words` and `ignorePaths` arrays case-insensitively with `yq`.                                                                      | Matches cspell JSON, JSONC, and TOML configs at the repository root, in `.config/`, and in `.vscode/` (globs such as `**/{,}cspell.config.{json,jsonc,toml}`). It deliberately skips JavaScript/TypeScript configs and commented JSONC that `yq` cannot sort, and YAML configs (`.yaml`/`.yml`), which `ryl`'s `sequence-ordering` rule sorts. |
| `gitignore_tidy`       | Deduplicates and sorts ignore entries.                                                                                                        | Matches files named `.*ignore` or any path ending in `.*ignore` (for example `.gitignore` and `.dockerignore`) and runs `gitignore-tidy`. That tool has no check mode, so both `check` and `fix` rewrite the file.                                                                                                                             |
| `jscpd_sort`           | Sorts the `ignore` and `reporters` arrays case-insensitively with `yq`.                                                                       | Matches `.jscpd*` and `jscpd*` at the root and below; excludes `**/*.pkl`.                                                                                                                                                                                                                                                                     |
| `key_sort`             | Recursively sorts all object keys in JSON files with `yq -iP 'sort_keys(..)'`.                                                                | Applies to JSON files only.                                                                                                                                                                                                                                                                                                                    |
| `sort_markdown_tables` | Sorts rows in tables marked with an HTML `<!-- smt -->` comment.                                                                              | Check runs `smt --check`, fix runs `smt --in-place`; applies to Markdown only. `smt` writes no trailing newline.                                                                                                                                                                                                                               |
| `toml_sort`            | Checks and fixes TOML key and table order with `toml-sort`.                                                                                   | Uses `--check --sort-table-keys --sort-inline-tables` for checks and `--in-place` for fixes; applies to TOML only. Excludes `**/tombi.toml`, `**/pyproject.toml`, and `**/Cargo.toml`.                                                                                                                                                         |

`check_placeholders`, `cspell_sort`, `gitignore_tidy`, `jscpd_sort`, `key_sort`, `sort_markdown_tables`, and `toml_sort` are the complete set of custom builtins. The `sorting` and `repository-checks` groups combine them with `hk` builtins such as `keep-sorted` and `ls-lint`; other groups use builtins such as `pkl`, `tombi`, `ryl`, and `rumdl`.

In this repository, `.config/hk.pkl` adds the following paths to the
`check-placeholders` exclusions because they intentionally mention the
placeholder marker:

- `docs/content/docs/explanation/optional-stacks.md`
- `docs/content/docs/how-to/enable-optional-stacks.mdx`
- `docs/content/docs/how-to/hk-and-megalinter.md`
- `docs/content/docs/how-to/migrate-zensical-to-starlight.md`
- `docs/content/docs/reference/copier-options.md`
- `docs/content/docs/reference/tooling-and-tasks.md`
- `docs/content/docs/tutorials/first-project.md`
- `docs/content/docs/*/explanation/optional-stacks.md`
- `docs/content/docs/*/how-to/enable-optional-stacks.mdx`
- `docs/content/docs/*/how-to/hk-and-megalinter.md`
- `docs/content/docs/*/how-to/migrate-zensical-to-starlight.md`
- `docs/content/docs/*/reference/copier-options.md`
- `docs/content/docs/*/reference/tooling-and-tasks.md`
- `docs/content/docs/*/tutorials/first-project.md`
- `tests/copier-docs.test.ts`

The `docs/content/docs/*/` paths cover frozen Docs versions so those copies can keep the placeholder examples from their own tags.

## Agent Plugin (`plugins/copier-mr-mise/`)

The repository includes an agent plugin under `plugins/copier-mr-mise/` (`plugin.json` and `skills/`) providing workflow skills for `copier-mr-mise` projects. Capa installs it as the `copier-mr-mise` plugin from `MRDGH2821/copier-mr-mise::plugins/copier-mr-mise`.

- **`file-copier-mr-mise-feedback`** — Explicitly invoked (`/file-copier-mr-mise-feedback`, `disable-model-invocation: true`); drafts and files scrubbed feedback issues to `MRDGH2821/copier-mr-mise` via `gh`, or prints ready-to-paste drafts and suggested `gh issue create --body-file` commands when `gh` is unavailable or unauthenticated.
- **`prepare-release`** — Prepares a release or pre-release branch, checks `docs/` commits when `docs/` exists, drafts the tag message, bumps the version, and opens a PR. It does not copy Docs source.
- **`tag-message`** — Drafts annotated SemVer tag messages from commits since the previous release tag.
- **`update-repo-metadata`** — Explicitly invoked (`/update-repo-metadata`, `disable-model-invocation: true`); inspects maintained project files, proposes merged topics and a description, confirms before writing, and updates GitHub (`gh`), GitLab (`glab`), or Forgejo/Gitea (`fj` for descriptions, REST API fallback and topics) metadata.
- **`which-skill`** — Explicitly invoked (`/which-skill <situation>`, `disable-model-invocation: true`); scans live YAML frontmatter from installed `SKILL.md` files across project, plugin-source, and user skill directories and recommends the top 1–3 domain/process matches without auto-invoking them.

Its version in `plugins/copier-mr-mise/plugin.json` is kept in sync by `cog bump` via `bun run bump:plugin`. The `hk` template pin is updated by `bun run bump:hk-template`.

## Cocogitto (`cog.toml`)

- **Tag prefix**: `v`
- **Valid scopes**: `cocogitto`, `copier`, `cspell`, `github`, `hk`, `jscpd`, `main` (root repository only), `megalinter`, `mise`, `pre-commit`, `prettier`, `treefmt`, `version`, `vscode`, `zed`
- **Pre-bump hooks**: Update `package.json` with `bun pm version`, update the `hk` template and plugin versions with `bun run bump:hk-template` and `bun run bump:plugin`, regenerate `CHANGELOG.md` with `bunx git-cliff`, and format it with `hk fix CHANGELOG.md`.
- **Post-bump hooks**: Force-sign the created Git tag with `git tag {{version_tag}} {{version_tag}}^{} --force --sign`.

Generated projects use the same tag prefix and scopes in `cog.toml.jinja` (without `main`), and their pre-bump hooks also bump the version in `Cargo.toml` when `q005_use_rust` is enabled and in `pyproject.toml` when `q005_use_python` is enabled.
