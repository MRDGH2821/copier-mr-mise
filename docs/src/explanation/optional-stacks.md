# Design of Optional Stacks

Every optional capability in `copier-mr-mise` is implemented as a self-contained bundle rather than a single shared config file.

## Modular `conf.d/` + `_exclude`

In `template/.config/mise/conf.d/`, each stack has its own TOML file (`python.toml`, `rust.toml`, `typst.toml`, `zensical-docs.toml`, `ai.toml`, `ui-design.toml`, plus one per CI provider). In `copier.yml`, `_exclude` conditionally drops the files for any disabled option:

- Disabling a stack leaves zero unused tool pins or workflows in the generated project.
- Enabling a stack later via `copier update` cleanly adds its `conf.d/` file and starter manifests without rewriting `.config/mise/config.toml`.

## Why Docs Source Lives Under `docs/src`

Zensical's default `docs_dir` is `docs`, which would ingest non-site material (such as agent notes or plugin directories) stored under `docs/`. Setting `docs_dir = "docs/src"` in `zensical.toml` and `template/zensical.toml.jinja` keeps the **Docs source** isolated from everything else under `docs/` and lets CI workflows filter cleanly on `docs/src/**`.
