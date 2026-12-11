# Enable or Toggle Optional Stacks

You can enable optional stacks when scaffolding a new repository with `-d` (`--data`) flags, or toggle them later with `copier update`.

## Language Stacks

=== "Python"

    Enable with `-d use_python=true` (default is `false`):

    - Adds `.config/mise/conf.d/python.toml` with `python`, `ruff`, `ty`, and `uv` (with `deps.uv.auto = true`).
    - Adds `pyproject.toml` (updated on release by `cog bump`).
    - Enables Ruff checks in `.config/hk.pkl`.

=== "Rust"

    Enable with `-d use_rust=true` (default is `false`):

    - Adds `.config/mise/conf.d/rust.toml` with `rust` (`clippy`, `rustfmt`), `cargo:cargo-edit`, and `mr-boxington`.
    - Adds `Cargo.toml` and `src/lib.rs` (versioned on release by `cog bump`).
    - Enables Cargo checks in `.config/hk.pkl`.

=== "Typst"

    Enable with `-d use_typst=true` (default is `false`):

    - Adds `.config/mise/conf.d/typst.toml` with `typst`, `tinymist`, and `typstyle`.
    - Enables Typst linting and formatting in `.config/hk.pkl`.

## Docs Stack (`use_docs`)

Enable with `-d use_docs=true` (default is `false`) to add a Zensical Docs site to your generated repository:

- Adds `.config/mise/conf.d/zensical-docs.toml` (pins `pypi:zensical` and provides `mise run docs` for `zensical serve`).
- Adds `zensical.toml` with `docs_dir = "docs/src"` (set `site_url` to replace `__FILL_ME_IN__`) and a starter `docs/src/index.md`.
- Adds the matching docs CI workflow for your chosen `ci` provider (`.github/workflows/docs.yml`, `.gitlab/workflows/docs.yml`, or `.forgejo/workflows/docs.yml`).

## AI & Orca Stacks

- **Capa AI (`use_ai`)**: Adds `AGENTS.md`, `CLAUDE.md`, `.config/capa/`, `.agents/skills/`, and `.config/mise/conf.d/ai.toml` (pins `capa` and provides `mise run ai-setup`).
- **Taste Skill (`use_taste_skill`)**: Available when `use_ai=true`. Adds `.config/capa/instructions/ui-design.md` and `.config/mise/conf.d/ui-design.toml`.
- **Orca (`use_orca`)**: Adds `orca.yaml` and `.worktreeinclude` for Orca-managed worktrees.

## Toggling Stacks on an Existing Repo

Run `copier update` without `--defaults` and answer the prompts for the stacks you want to change, or pass `-d` directly:

```sh
mise exec copier -- copier update -d use_docs=true
```
