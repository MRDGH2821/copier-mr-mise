---
description: Complete reference for copier.yml metadata, questions, conditional exclusions, migrations, and post-copy tasks.
title: Copier Options and Tasks
---

This page documents every question, conditional exclusion, migration, and post-copy task that Copier applies to this template. All of them are defined in `copier.yml`; the files that get copied are rendered from `template/`, which `copier.yml` selects with `_subdirectory: template`.

Copier requires `>= 9.3.0` (`_min_copier_version`). `_envops` keeps trailing newlines and trims block and list margins so Jinja whitespace does not leak into generated files.

## Template Metadata

| Key                             | Value      | Purpose                                                           |
| :------------------------------ | :--------- | :---------------------------------------------------------------- |
| `_min_copier_version`           | `9.3.0`    | Minimum Copier version required to render or update the template. |
| `_subdirectory`                 | `template` | Directory whose contents are copied into the generated project.   |
| `_envops.keep_trailing_newline` | `true`     | Preserve the final newline in rendered files.                     |
| `_envops.lstrip_blocks`         | `true`     | Strip whitespace from block margins.                              |
| `_envops.trim_blocks`           | `true`     | Remove newlines after block tags.                                 |

## Template Questions

`q000_project_slug` is derived automatically (`ask: false`) from `q000_project_name` by lowercasing, replacing spaces, dots, and underscores with hyphens, and trimming hyphens.

`q002_docs_engine` is only prompted when `q001_use_docs` is `true`, `q007_build_cli` only when `q005_use_rust` is `true`, and `q010_use_taste_skill` only when `q010_use_ai` is `true` (their `when` conditions). Every other option is asked on each copy or update unless a `when` clause suppresses it.

| Option                 | Type   | Default     | Prompted when                       | What it adds to the generated project                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :--------------------- | :----- | :---------- | :---------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `q000_ci`              | `str`  | `github`    | Always                              | The CI provider (`github`, `gitlab`, or `forgejo`); selects which forge CI tree Copier keeps.                                                                                                                                                                                                                                                                                                                                                                                      |
| `q000_project_name`    | `str`  | —           | Always                              | Project name. Must start with a letter and contain only letters, digits, spaces, dots, hyphens, or underscores. `cog.toml`, `package.json`, `pyproject.toml`, and `Cargo.toml` derive their repository/package names from `q000_project_slug`, which lowercases the name, replaces spaces, dots, and underscores with hyphens, and trims hyphens.                                                                                                                                  |
| `q001_use_docs`        | `bool` | `false`     | Always                              | Include the Docs stack for the selected `q002_docs_engine`: site config, Docs source, docs tooling, and the docs workflow for the chosen CI provider.                                                                                                                                                                                                                                                                                                                              |
| `q002_docs_engine`     | `str`  | `starlight` | Only when `q001_use_docs` is `true` | Select the Docs engine: `starlight` (root-config Astro/Starlight site) or `zensical` (Zensical site).                                                                                                                                                                                                                                                                                                                                                                              |
| `q004_use_typst`       | `bool` | `false`     | Always                              | Include Typst tooling: `.config/mise/conf.d/typst.toml` and the optional `typst` hk group.                                                                                                                                                                                                                                                                                                                                                                                         |
| `q005_use_python`      | `bool` | `false`     | Always                              | Include Python and Ruff tooling: `pyproject.toml`, `.config/mise/conf.d/python.toml`, and (with `q010_use_ai`) the `python-pro` Capa skill.                                                                                                                                                                                                                                                                                                                                        |
| `q005_use_rust`        | `bool` | `false`     | Always                              | Include Rust and Cargo checks: `Cargo.toml`, starter binary `src/main.rs` (no `src/lib.rs`), `.config/mise/conf.d/rust.toml`, and (with `q010_use_ai`) the `rust-engineer` Capa skill.                                                                                                                                                                                                                                                                                             |
| `q007_build_cli`       | `bool` | `false`     | Only when `q005_use_rust` is `true` | Include the optional Rust CLI release stack: `.anodizer.yaml`, the Rust CLI Release workflow (plus **Rust CLI Snapshot** and reusable `rust-cli-build.yml` on GitHub and Forgejo), `.github/workflows/cargo-tests.yml` on GitHub, the `anodizer` pin in `.config/mise/conf.d/rust.toml`, a `CONTRIBUTING.md` Releasing section, and, with `q010_use_ai`, the `.config/capa/rules/rust-cli-release.md` rule plus the `cli-for-agents`, `unix-cli`, and `cli-developer` Capa skills. |
| `q010_use_ai`          | `bool` | `false`     | Always                              | Include Capa-managed agent instructions and skills: `AGENTS.md`, `CLAUDE.md`, `.config/capa/`, and `.config/mise/conf.d/ai.toml`. Copier does not copy `.agents/`; `mise run ai-setup` generates the agent skill and MCP files (see [Agent files are generated, not copied](#agent-files-are-generated-not-copied)).                                                                                                                                                               |
| `q010_use_orca`        | `bool` | `false`     | Always                              | Include `orca.yaml` and `.worktreeinclude` for Orca-managed worktrees.                                                                                                                                                                                                                                                                                                                                                                                                             |
| `q010_use_taste_skill` | `bool` | `false`     | Only when `q010_use_ai` is `true`   | Include the Taste Skill bundle: `.config/capa/instructions/ui-design.md`, `.config/mise/conf.d/ui-design.toml`, a `design.md` step in the `markdown` hk group, and the `taste-skill` Capa plugin. It does not create a `DESIGN.md`; that file is optional and user-authored.                                                                                                                                                                                                       |

### Option details

- `q000_ci` choices are `Forgejo CI` (`forgejo`), `GitHub CI` (`github`), and `GitLab CI` (`gitlab`), with `github` as the default. The help text is "What Continuous Integration service do you want to use?".
- `q000_project_name` has a validator that rejects an empty value and any name that does not match `^[a-zA-Z][a-zA-Z0-9 ._-]*$`. The error messages are "project_name must not be empty." and "project_name must start with a letter and contain only letters, digits, spaces, dots, hyphens, or underscores.".
- `q005_use_python` adds `pyproject.toml` (PEP 621 project name and version `0.0.0`) and `.config/mise/conf.d/python.toml`, which pins `python`, `ruff`, `ty`, and `uv`, with `deps.uv.auto = true`. With `q010_use_ai`, it also adds the `python-pro` Capa skill.
- `q005_use_rust` adds `Cargo.toml` (edition `2024`, normalized package name, version `0.0.0`), a starter hello-world binary at `src/main.rs` (no `src/lib.rs`), and `.config/mise/conf.d/rust.toml`, which pins `rust` with the `clippy` and `rustfmt` components, `cargo:cargo-edit`, and `mr-boxington` (plus `anodizer` when `q007_build_cli` is `true`).
  With `q010_use_ai`, it also adds the `rust-engineer` Capa skill.
- `q007_build_cli` adds `.anodizer.yaml`, the Rust CLI Release workflow (`.github/workflows/rust-cli-release.yml`, `.gitlab/workflows/rust-cli-release.yml`, or `.forgejo/workflows/rust-cli-release.yml`), the companion `rust-cli-build.yml` and `rust-cli-snapshot.yml` workflows on GitHub and Forgejo,
  `.github/workflows/cargo-tests.yml` on GitHub, the `anodizer` pin in `.config/mise/conf.d/rust.toml`,
  and a Releasing section in `CONTRIBUTING.md`. With `q010_use_ai`, it also adds the `rust-cli-release` rule and the `cli-for-agents`, `unix-cli`, and `cli-developer` skills.
- `q004_use_typst` adds `.config/mise/conf.d/typst.toml`, which pins `typst`, `tinymist`, and `typstyle`.
- `q001_use_docs` adds the selected Docs engine's stack. With `q010_use_ai`, it also adds the `accuracy-verifier` Capa skill.
- `q002_docs_engine=starlight` adds Astro configuration at the repository root
  (`astro.config.mjs`, `tsconfig.json`, and Starlight scripts, dependencies,
  `"type": "module"`, and dependency overrides in `package.json`),
  `docs/content.config.ts`, `docs/content/docs/index.mdx`,
  `docs/content/docs/how-to/keep-starlight-docs-versions.md`,
  `docs/content/versions/`, `docs/assets/`,
  `docs/public/favicon.svg`, `tests/docs.test.ts`,
  `.config/mise/conf.d/starlight-docs.toml` (`mise run docs` runs
  `bun run docs:dev`; `node_modules/.bin` is on `PATH`), and the
  `starlight-docs.yml` workflow. Its `astro.config.mjs` has a `__FILL_ME_IN__`
  `site` placeholder and a `base` derived from `q000_project_slug`.
  Starlight projects also install `starlight-versions` and start with an empty
  `versions` list; the plugin is enabled when that list is nonempty. With
  `q010_use_ai`, they also get the `versioned-docs` rule.
- `q002_docs_engine=zensical` adds `.config/mise/conf.d/zensical-docs.toml`
  (`pypi:zensical` pin, `docs` task = `zensical serve`), `zensical.toml` with
  `docs_dir = "docs/src"` and a `site_url` placeholder, `docs/src/index.md`,
  and the `zensical-docs.yml` workflow.
- No lockfiles are copied; Starlight projects run `mise run prepare` and commit
  `bun.lock`. Existing Zensical projects answer `q002_docs_engine=zensical` on
  `copier update`.
- `q010_use_orca` adds `orca.yaml` (an Orca setup script and agent startup policy) and `.worktreeinclude` (copies `.env`, `.env.local`, and `.envrc.local` into worktrees).
- `q010_use_ai` adds `.config/mise/conf.d/ai.toml`, which pins `github:infragate/capa`, defines the `ai-setup` task (`capa install --yes`), declares the `deps.capabilities` provider, adds a `postinstall` hook that runs `ai-setup`, and adds an `enter` hook that runs `capa start`.
- `q010_use_taste_skill` adds `.config/mise/conf.d/ui-design.toml`, which pins `npm:@google/design.md` for the `design.md` hk step (`designmd lint` on `DESIGN.md` and `**/DESIGN.md`), and the `taste-skill` Capa plugin (`Leonxlnx/taste-skill`).

### Agent files are generated, not copied

When `q010_use_ai` is `true`, Copier copies `AGENTS.md`, `CLAUDE.md`, the `.config/capa/` directory (configuration, instructions, and rules), and `.config/mise/conf.d/ai.toml`. It does not copy `.agents/`, `.claude/`, or `.codex/`.

Those agent directories are generated by `capa install --yes`, which is the `ai-setup` task. Running it writes `.agents/skills/`, `.claude/`, `.codex/`, `.config/capa/capabilities.lock`, and `.mcp.json`.
The `ai.toml` `postinstall` hook runs `ai-setup` when tools are installed, the `enter` hook runs `capa start`, and the `deps.capabilities` provider runs `capa install --yes` when its sources change.
The `prepare` task still runs `bun install`; run `mise run ai-setup` to set up the agent files.

## Conditional Exclusions (`_exclude`)

`_exclude` keeps paths out of generated projects. Jinja expressions are evaluated for each set of answers; entries without an expression are always excluded. Paths are relative to the generated project root.

| Copied only when                                                                      | Paths that are excluded otherwise                                                                                                                                                                                                                                                                                                                                                                      |
| :------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Always (no condition)                                                                 | `*.py[co]`, `.DS_Store`, `.git`, `.svn`, `__pycache__`, `copier.yaml`, `copier.yml`, `megalinter-reports`, `~*`                                                                                                                                                                                                                                                                                        |
| `q000_ci == 'github'`                                                                 | `.github`, `.config/mise/conf.d/github.toml`                                                                                                                                                                                                                                                                                                                                                           |
| `q000_ci == 'gitlab'`                                                                 | `.gitlab`, `.gitlab-ci.yml`, `.config/mise/conf.d/gitlab.toml`                                                                                                                                                                                                                                                                                                                                         |
| `q000_ci == 'forgejo'`                                                                | `.forgejo`, `.config/mise/conf.d/forgejo.toml`, `.lycheeignore`                                                                                                                                                                                                                                                                                                                                        |
| `q010_use_ai == true`                                                                 | `AGENTS.md`, `CLAUDE.md`, `.config/capa`, `.config/mise/conf.d/ai.toml`                                                                                                                                                                                                                                                                                                                                |
| `q010_use_ai == true`, `q001_use_docs == true`, and `q002_docs_engine == 'starlight'` | `.config/capa/rules/versioned-docs.md`                                                                                                                                                                                                                                                                                                                                                                 |
| `q001_use_docs == true` and `q002_docs_engine == 'starlight'`                         | `astro.config.mjs`, `tsconfig.json`, `docs/content.config.ts`, `docs/content/docs`, `docs/content/versions`, `docs/assets`, `docs/public`, `lychee.toml`, `tests/docs.test.ts`, `.config/mise/conf.d/starlight-docs.toml`                                                                                                                                                                              |
| `q001_use_docs == true` and `q002_docs_engine == 'zensical'`                          | `zensical.toml`, `docs/src`, `.config/mise/conf.d/zensical-docs.toml`                                                                                                                                                                                                                                                                                                                                  |
| `q001_use_docs == true`, `q002_docs_engine == 'starlight'`, `q000_ci == 'github'`     | `.github/workflows/starlight-docs.yml`                                                                                                                                                                                                                                                                                                                                                                 |
| `q001_use_docs == true`, `q002_docs_engine == 'starlight'`, `q000_ci == 'gitlab'`     | `.gitlab/workflows/starlight-docs.yml`                                                                                                                                                                                                                                                                                                                                                                 |
| `q001_use_docs == true`, `q002_docs_engine == 'starlight'`, `q000_ci == 'forgejo'`    | `.forgejo/workflows/starlight-docs.yml`                                                                                                                                                                                                                                                                                                                                                                |
| `q001_use_docs == true`, `q002_docs_engine == 'zensical'`, `q000_ci == 'github'`      | `.github/workflows/zensical-docs.yml`                                                                                                                                                                                                                                                                                                                                                                  |
| `q001_use_docs == true`, `q002_docs_engine == 'zensical'`, `q000_ci == 'gitlab'`      | `.gitlab/workflows/zensical-docs.yml`                                                                                                                                                                                                                                                                                                                                                                  |
| `q001_use_docs == true`, `q002_docs_engine == 'zensical'`, `q000_ci == 'forgejo'`     | `.forgejo/workflows/zensical-docs.yml`                                                                                                                                                                                                                                                                                                                                                                 |
| `q010_use_orca == true`                                                               | `.worktreeinclude`, `orca.yaml`                                                                                                                                                                                                                                                                                                                                                                        |
| `q005_use_python == true`                                                             | `pyproject.toml`, `.config/mise/conf.d/python.toml`                                                                                                                                                                                                                                                                                                                                                    |
| `q005_use_rust == true`                                                               | `Cargo.toml`, `src/main.rs`, `.config/mise/conf.d/rust.toml`                                                                                                                                                                                                                                                                                                                                           |
| `q007_build_cli == true` and `q005_use_rust == true`                                  | `.anodizer.yaml`, `.config/capa/rules/rust-cli-release.md`, `.forgejo/workflows/rust-cli-build.yml`, `.forgejo/workflows/rust-cli-release.yml`, `.forgejo/workflows/rust-cli-snapshot.yml`, `.github/workflows/cargo-tests.yml`, `.github/workflows/rust-cli-build.yml`, `.github/workflows/rust-cli-release.yml`, `.github/workflows/rust-cli-snapshot.yml`, `.gitlab/workflows/rust-cli-release.yml` |
| `q004_use_typst == true`                                                              | `.config/mise/conf.d/typst.toml`                                                                                                                                                                                                                                                                                                                                                                       |
| `q010_use_taste_skill == true`                                                        | `.config/capa/instructions/ui-design.md`, `.config/mise/conf.d/ui-design.toml`                                                                                                                                                                                                                                                                                                                         |

Because `q010_use_taste_skill` is only prompted when `q010_use_ai` is `true`, its exclusion is reachable only together with the `q010_use_ai` row.
The `q002_docs_engine` rows are reachable only when `q001_use_docs` is `true`.
The docs rows depend on `q001_use_docs`, `q002_docs_engine`, and for workflows the CI provider; the whole CI directory is already excluded when a different provider is selected.
`q007_build_cli` is only prompted when `q005_use_rust` is `true`, and its exclusions apply only when both `q007_build_cli` and `q005_use_rust` are `true`.

## Migrations (`_migrations`)

`_migrations` runs commands during every `copier update`. Entries are unversioned and gated by `when` (`before` or `after`; omitting `when` defaults to `after`). The table lists every entry in `copier.yml`, in order.

| When     | Action                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `before` | If `.yamlfix.toml` or `.yamllint*` exists, run `mise exec --no-deps aqua:owenlamont/ryl@latest -- ryl --migrate-configs --migrate-stdout` into `.copier-migration-ryl-migrated.toml` (dropping empty output); if `.config/capa/config.toml` exists, convert it in place to `.copier-migration-capa-config.yaml` with `mise exec --no-deps yq -- yq -i -p toml -o yaml`; if `.config/cspell.json` or `.cspell.json` exists, convert it to `.copier-migration-cspell.yaml` with `mise exec --no-deps yq -- yq -i -p json -o yaml`.           |
| `before` | Stage legacy files (`cliff.toml`, `hk.pkl`, `.rumdl.toml`, `.ryl.toml`, `typos.toml`, `.jscpd.json`, `mise.toml`, `capabilities.yaml`, and `.config/capabilities/`) to `.copier-migration-*` paths if present.                                                                                                                                                                                                                                                                                                                             |
| `after`  | Restore or merge staged files into their new locations (merging differing collisions inline with `git merge-file`, registering conflicted targets in `.git/index` as unmerged stage 2/3 entries, and falling back to `.bak` on symlinks, errors, or already-conflicted targets), clean up `.mise/locks/` and `mise.lock` when `mise.toml` migrated, and remove `.yamlfix.toml`, `.yamllint*`, `.github/workflows/cocogitto.yml`, `.github/workflows/treefmt.yml`, `apm.yml`, `apm.lock.yaml`, `.treefmt.toml`, and `.config/treefmt.toml`. |

File-move migrations stage legacy files to `.copier-migration-*` names in `before` and restore or merge them in `after` once the incoming template files are in place.

## Post-Copy Tasks (`_tasks`)

These Copier tasks are not `mise` tasks in the generated project. Tasks 1 and 2 run during `copier copy`; task 3 runs on copy and update whenever the selected CI provider is not GitHub. They run in the order listed.

|  #  | Task                               | Runs when             |
| :-: | :--------------------------------- | :-------------------- |
|  1  | Check `mise` availability          | `copy`                |
|  2  | Generate the license               | `copy`                |
|  3  | Localize the `mise` install script | `q000_ci != 'github'` |

The exact commands are:

```sh
# 1. Check mise availability (copy)
command -v mise > /dev/null 2>&1 && echo "✓ mise is installed" || echo "✗ mise not found! Please install from here - https://mise.jdx.dev/"

# 2. Generate the license (copy)
mise exec --no-deps pypi:lic-cli -- lic

# 3. Localize the mise install script (q000_ci != 'github')
mise generate install-script --localize --write
```

The license task fetches and runs `lic-cli`, so it needs network access. The `mise` check only prints guidance when the tool is missing. The install-script task generates a localized installer for non-GitHub CI providers.
