# Copier Options and Tasks

This page documents every question, conditional exclusion, versioned migration, and post-copy task that Copier applies to this template. All of them are defined in `copier.yml`; the files that get copied are rendered from `template/`, which `copier.yml` selects with `_subdirectory: template`.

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

`use_taste_skill` is only prompted when `use_ai` is `true` (its `when` condition). Every other option is asked on each copy or update unless a `when` clause suppresses it.

| Option            | Type   | Default  | Prompted when                | What it adds to the generated project                                                                                                                                                                                                                                                                                |
| :---------------- | :----- | :------- | :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci`              | `str`  | `github` | Always                       | The CI provider (`github`, `gitlab`, or `forgejo`); selects which forge CI tree Copier keeps.                                                                                                                                                                                                                        |
| `project_name`    | `str`  | —        | Always                       | Project name. Must start with a letter and contain only letters, digits, spaces, dots, hyphens, or underscores. Copier lowercases it and replaces spaces, dots, and underscores with hyphens for package names; the Cargo package name also trims leading and trailing hyphens.                                      |
| `use_ai`          | `bool` | `false`  | Always                       | Include Capa-managed agent instructions and skills: `AGENTS.md`, `CLAUDE.md`, `.config/capa/`, and `.config/mise/conf.d/ai.toml`. Copier does not copy `.agents/`; `mise run ai-setup` generates the agent skill and MCP files (see [Agent files are generated, not copied](#agent-files-are-generated-not-copied)). |
| `use_docs`        | `bool` | `false`  | Always                       | Include the Docs stack: `zensical.toml`, `docs/src/index.md`, `.config/mise/conf.d/zensical-docs.toml`, and the docs workflow for the chosen CI provider.                                                                                                                                                            |
| `use_orca`        | `bool` | `false`  | Always                       | Include `orca.yaml` and `.worktreeinclude` for Orca-managed worktrees.                                                                                                                                                                                                                                               |
| `use_python`      | `bool` | `false`  | Always                       | Include Python and Ruff tooling: `pyproject.toml` and `.config/mise/conf.d/python.toml`.                                                                                                                                                                                                                             |
| `use_rust`        | `bool` | `false`  | Always                       | Include Rust and Cargo checks: `Cargo.toml` and `.config/mise/conf.d/rust.toml`. The template has no `src/` directory, so it adds no library, binary, or starter source file.                                                                                                                                        |
| `use_taste_skill` | `bool` | `false`  | Only when `use_ai` is `true` | Include the Taste Skill bundle: `.config/capa/instructions/ui-design.md`, `.config/mise/conf.d/ui-design.toml`, a `design.md` step in the `markdown` hk group, and the `taste-skill` Capa plugin. It does not create a `DESIGN.md`; that file is optional and user-authored.                                         |
| `use_typst`       | `bool` | `false`  | Always                       | Include Typst tooling: `.config/mise/conf.d/typst.toml` and the optional `typst` hk group.                                                                                                                                                                                                                           |

### Option details

- `ci` choices are `Forgejo CI` (`forgejo`), `GitHub CI` (`github`), and `GitLab CI` (`gitlab`), with `github` as the default. The help text is "What Continuous Integration service do you want to use?".
- `project_name` has a validator that rejects an empty value and any name that does not match `^[a-zA-Z][a-zA-Z0-9 ._-]*$`. The error messages are "project_name must not be empty." and "project_name must start with a letter and contain only letters, digits, spaces, dots, hyphens, or underscores.".
- `use_python` adds `pyproject.toml` (PEP 621 project name and version `0.0.0`) and `.config/mise/conf.d/python.toml`, which pins `python` `3.15.2`, `ruff` `0.17.6`, `ty` `1.3.0`, and `uv` `0.13.13`, with `deps.uv.auto = true`.
- `use_rust` adds `Cargo.toml` (edition `2024`, normalized package name, version `0.0.0`) and `.config/mise/conf.d/rust.toml`, which pins `rust` `1.100.1` with the `clippy` and `rustfmt` components, `cargo:cargo-edit` `0.13.14`, and `mr-boxington` `2.0.1`.
- `use_typst` adds `.config/mise/conf.d/typst.toml`, which pins `typst` `0.15.1`, `tinymist` `0.15.14`, and `typstyle` `0.15.4`.
- `use_docs` adds `.config/mise/conf.d/zensical-docs.toml`, which pins `pypi:zensical` `0.1.5` and defines the `docs` task (`zensical serve`), plus `zensical.toml` with `docs_dir = "docs/src"` and a `site_url` placeholder to replace before deploying, plus `docs/src/index.md`, plus the docs workflow for the chosen CI provider.
- `use_orca` adds `orca.yaml` (an Orca setup script and agent startup policy) and `.worktreeinclude` (copies `.env`, `.env.local`, and `.envrc.local` into worktrees).
- `use_ai` adds `.config/mise/conf.d/ai.toml`, which pins `github:infragate/capa` `2.5.0`, defines the `ai-setup` task (`capa install --yes`), adds a `postinstall` hook that runs `ai-setup`, an `enter` hook that runs `capa start`, and redefines `prepare` to run `ai-setup`.
- `use_taste_skill` adds `.config/mise/conf.d/ui-design.toml`, which pins `npm:@google/design.md` `0.4.0` for the `design.md` hk step (`designmd lint` on `DESIGN.md` and `**/DESIGN.md`), and the `taste-skill` Capa plugin (`Leonxlnx/taste-skill`).

### Agent files are generated, not copied

When `use_ai` is `true`, Copier copies `AGENTS.md`, `CLAUDE.md`, the `.config/capa/` directory (configuration, instructions, and rules), and `.config/mise/conf.d/ai.toml`. It does not copy `.agents/`, `.claude/`, or `.codex/`.

Those agent directories are generated by `capa install --yes`, which is the `ai-setup` task. Running it writes `.agents/skills/`, `.claude/`, `.codex/`, `.config/capa/capabilities.lock`, and `.mcp.json`. The `ai.toml` `postinstall` hook runs `ai-setup` when tools are installed, the `enter` hook runs `capa start`, and `prepare` is redefined to run `ai-setup` when `use_ai` is `true`.

## Conditional Exclusions (`_exclude`)

`_exclude` keeps paths out of generated projects. Jinja expressions are evaluated for each set of answers; entries without an expression are always excluded. Paths are relative to the generated project root.

| Copied only when                         | Paths that are excluded otherwise                                                                               |
| :--------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| Always (no condition)                    | `*.py[co]`, `.DS_Store`, `.git`, `.svn`, `__pycache__`, `copier.yaml`, `copier.yml`, `megalinter-reports`, `~*` |
| `ci == 'github'`                         | `.github`, `.config/mise/conf.d/github.toml`                                                                    |
| `ci == 'gitlab'`                         | `.gitlab`, `.gitlab-ci.yml`, `.config/mise/conf.d/gitlab.toml`                                                  |
| `ci == 'forgejo'`                        | `.forgejo`, `.config/mise/conf.d/forgejo.toml`, `.lycheeignore`                                                 |
| `use_ai == true`                         | `AGENTS.md`, `CLAUDE.md`, `.config/capa`, `.config/mise/conf.d/ai.toml`                                         |
| `use_docs == true`                       | `zensical.toml`, `docs/src`, `.config/mise/conf.d/zensical-docs.toml`                                           |
| `use_docs == true` and `ci == 'github'`  | `.github/workflows/docs.yml`                                                                                    |
| `use_docs == true` and `ci == 'gitlab'`  | `.gitlab/workflows/docs.yml`                                                                                    |
| `use_docs == true` and `ci == 'forgejo'` | `.forgejo/workflows/docs.yml`                                                                                   |
| `use_orca == true`                       | `.worktreeinclude`, `orca.yaml`                                                                                 |
| `use_python == true`                     | `pyproject.toml`, `.config/mise/conf.d/python.toml`                                                             |
| `use_rust == true`                       | `Cargo.toml`, `.config/mise/conf.d/rust.toml`                                                                   |
| `use_typst == true`                      | `.config/mise/conf.d/typst.toml`                                                                                |
| `use_taste_skill == true`                | `.config/capa/instructions/ui-design.md`, `.config/mise/conf.d/ui-design.toml`                                  |

Because `use_taste_skill` is only prompted when `use_ai` is `true`, its exclusion is reachable only together with the `use_ai` row. The `use_docs` docs-workflow rows are the only entries that depend on both `use_docs` and the CI provider; the whole CI directory is already excluded when a different provider is selected.

## Versioned Migrations (`_migrations`)

`_migrations` runs commands during `copier update`. Each entry has a `version`; `when` can be `before` (before the new template files are copied), `after` (after), or omitted (always). The table lists every entry in `copier.yml`, in order.

| Version   | When               | Action                                                                                                                                                                                                                                                                              |
| :-------- | :----------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v0.4.1`  | `before`           | If `.github/workflows/treefmt.yml` exists, rename it to `.github/workflows/mise-check.yml` (keeping a backup).                                                                                                                                                                      |
| `v0.10.0` | `before`           | Run `mise exec aqua:owenlamont/ryl -- ryl --migrate-configs --migrate-write`.                                                                                                                                                                                                       |
| `v0.10.0` | `before`           | Create `.config/`; if present, move `cliff.toml` to `.config/cliff.toml`, `.cspell.json` to `.config/cspell.json`, `hk.pkl` to `.config/hk.pkl`, `.rumdl.toml` to `.config/rumdl.toml`, and `.ryl.toml` to `.config/ryl.toml`.                                                      |
| `v0.10.0` | `before`           | If `.config/ryl.toml` exists, move it to `.copier-migration-ryl.toml`.                                                                                                                                                                                                              |
| `v0.10.0` | `after`            | If `.copier-migration-ryl.toml` exists, move it back to `.config/ryl.toml`.                                                                                                                                                                                                         |
| `v0.11.0` | `before`           | If `typos.toml` exists, rename it to `.typos.toml`.                                                                                                                                                                                                                                 |
| `v0.12.0` | `before`           | Create `.config/`; if present, move `.jscpd.json` to `.config/jscpd.json` and `.treefmt.toml` to `.config/treefmt.toml`.                                                                                                                                                            |
| `v0.12.0` | `after`            | Remove `.github/workflows/cocogitto.yml`.                                                                                                                                                                                                                                           |
| `v0.13.0` | Always (no `when`) | Remove `apm.yml` and `apm.lock.yaml`.                                                                                                                                                                                                                                               |
| `v0.16.0` | `before`           | If `.oxfmtrc.json` does not exist, run `mise exec oxfmt -- oxfmt --migrate=prettier`.                                                                                                                                                                                               |
| `v0.16.0` | `before`           | If `.oxfmtrc.json` exists, move it to `.copier-migration-oxfmt.json`.                                                                                                                                                                                                               |
| `v0.16.0` | `after`            | If `.copier-migration-oxfmt.json` exists, move it back to `.oxfmtrc.json`.                                                                                                                                                                                                          |
| `v0.24.0` | `before`           | If `mise.toml` exists, move it to `.copier-migration-mise.toml`.                                                                                                                                                                                                                    |
| `v0.24.0` | `after`            | If `.copier-migration-mise.toml` exists, move it to `.config/mise/config.toml`, remove `.mise/locks/`, and remove `mise.lock`.                                                                                                                                                      |
| `v0.35.1` | `before`           | Stage `.config/capabilities/`, `capabilities.yaml`, and `.config/capa/config.toml` to `.copier-migration-*` paths if present.                                                                                                                                                       |
| `v0.35.1` | `after`            | Merge staged `.config/capabilities/` files into `.config/capa/` (moving user-only files and saving differing collisions as `.bak`), back up differing `capabilities.yaml` as `.config/capa/config.yaml.bak`, and save `.config/capa/config.toml` as `.config/capa/config.toml.bak`. |

The v0.10.0, v0.16.0, v0.24.0, and v0.35.1 entries stage files to `.copier-migration-*` names in `before` and restore or back them up in `after` once the new template files are in place.

## Post-Copy Tasks (`_tasks`)

These are Copier tasks that run during `copier copy`; they are not `mise` tasks in the generated project. They run in the order listed.

|  #  | Task                               | Runs when        |
| :-: | :--------------------------------- | :--------------- |
|  1  | Check `mise` availability          | `copy`           |
|  2  | Generate the license               | `copy`           |
|  3  | Localize the `mise` install script | `ci != 'github'` |

The exact commands are:

```sh
# 1. Check mise availability (copy)
command -v mise > /dev/null 2>&1 && echo "✓ mise is installed" || echo "✗ mise not found! Please install from here - https://mise.jdx.dev/"

# 2. Generate the license (copy)
uvx --from lic-cli lic

# 3. Localize the mise install script (ci != 'github')
mise generate install-script --localize --write
```

The license task fetches and runs `lic-cli`, so it needs network access. The `mise` check only prints guidance when the tool is missing. The install-script task generates a localized installer for non-GitHub CI providers.
