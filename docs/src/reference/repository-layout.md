# Repository Layout

This repository is the Copier template itself. Files copied into generated projects live under `template/` (`_subdirectory: template` in `copier.yml`).

## Top-Level Structure

| Path                 | Purpose                                                                             |
| :------------------- | :---------------------------------------------------------------------------------- |
| `.config/mise/`      | Pinned tools (`config.toml`), modular stack configs (`conf.d/`), and lockfiles.     |
| `.config/hk.pkl`     | `hk` linter, formatter, and Git hook configuration.                                 |
| `.github/workflows/` | CI workflows (`mega-linter.yml`, `docs.yml`, etc.).                                 |
| `cog.toml`           | Cocogitto Conventional Commits scopes and release hooks.                            |
| `copier.yml`         | Copier questions, `_exclude` rules, `_migrations`, and `_tasks`.                    |
| `docs/src/`          | Docs source for this Zensical Docs site.                                            |
| `plugins/`           | Agent plugin (`copier-mr-mise`) with `prepare-release` and `tag-message` skills.    |
| `src/`               | Shared `hk` Pkl package (`src/hk-hooks/`) and maintenance scripts (`src/scripts/`). |
| `template/`          | Files scaffolded into generated projects.                                           |
| `zensical.toml`      | Zensical configuration for this repository's Docs site.                             |

## Jinja Templates under `template/`

Files ending in `.jinja` are rendered by Copier using your answers:

- `template/.config/capa/config.yaml.jinja`
- `template/.config/hk.pkl.jinja`
- `template/.v8rignore.jinja`
- `template/Cargo.toml.jinja`
- `template/README.md.jinja`
- `template/cog.toml.jinja`
- `template/docs/src/index.md.jinja`
- `template/package.json.jinja`
- `template/pyproject.toml.jinja`
- `template/zensical.toml.jinja`
- `template/{{_copier_conf.answers_file}}.jinja`
