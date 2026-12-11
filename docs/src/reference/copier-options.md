# Copier Options and Tasks

All template questions, conditional exclusions, migrations, and post-copy tasks are defined in `copier.yml` (requires Copier `>= 9.3.0`).

## Template Questions

| Option            | Type   | Default  | Description                                                                                                     |
| :---------------- | :----- | :------- | :-------------------------------------------------------------------------------------------------------------- |
| `ci`              | `str`  | `github` | CI provider (`github`, `gitlab`, or `forgejo`).                                                                 |
| `project_name`    | `str`  | —        | Project name; must start with a letter and contain only letters, digits, spaces, dots, hyphens, or underscores. |
| `use_ai`          | `bool` | `false`  | Include Capa-managed `AGENTS.md`, `CLAUDE.md`, `.config/capa/`, `.agents/skills/`, and `ai.toml`.               |
| `use_docs`        | `bool` | `false`  | Include the Docs stack (`zensical.toml`, `docs/src/`, `zensical-docs.toml`, and platform docs workflows).       |
| `use_orca`        | `bool` | `false`  | Include `orca.yaml` and `.worktreeinclude`.                                                                     |
| `use_python`      | `bool` | `false`  | Include `pyproject.toml` and `.config/mise/conf.d/python.toml` (`python`, `ruff`, `ty`, `uv`).                  |
| `use_rust`        | `bool` | `false`  | Include `Cargo.toml`, `src/lib.rs`, and `.config/mise/conf.d/rust.toml`.                                        |
| `use_taste_skill` | `bool` | `false`  | Include `ui-design.md` and `ui-design.toml` (only prompted when `use_ai` is `true`).                            |
| `use_typst`       | `bool` | `false`  | Include `.config/mise/conf.d/typst.toml` (`typst`, `tinymist`, `typstyle`).                                     |

## Post-Copy Tasks (`_tasks`)

1. **Check `mise` availability** (on `copy`): Verifies `mise` is on `PATH` and prints installation guidance if missing.
2. **Generate license** (on `copy`): Runs `uvx --from lic-cli lic`.
3. **Localize `mise` install script** (when `ci != 'github'`): Runs `mise generate install-script --localize --write`.
