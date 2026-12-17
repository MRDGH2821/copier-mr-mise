# Design of Optional Stacks

Every optional capability in `copier-mr-mise` is a self-contained bundle: a question in `copier.yml`, a set of files under `template/`, and a matching `_exclude` rule. Disabling a bundle removes its files; enabling it later adds them back.

## How bundles work

`copier.yml` defines the questions (`q005_use_python`, `q005_use_rust`, `q001_use_typst`, `q001_use_docs`, `q010_use_ai`, `q010_use_taste_skill`, `q010_use_orca`, and `q000_ci`). Its `_exclude` list drops the files for any answer that is `false` or that does not match the chosen `CI provider`.

In `template/.config/mise/conf.d/`, each stack has its own TOML fragment (`python.toml`, `rust.toml`, `typst.toml`, `zensical-docs.toml`, `ai.toml`, `ui-design.toml`, plus one per `CI provider`). `mise` merges those fragments into the project's tool configuration.

- Disabling a stack leaves zero unused tool pins or workflows in the generated project.
- Enabling a stack later with `copier update` cleanly adds its fragment and starter manifests without rewriting `.config/mise/config.toml`.

| Option                 | Default  | What it adds                                                                                                            |
| :--------------------- | :------- | :---------------------------------------------------------------------------------------------------------------------- |
| `q000_ci`              | `github` | The `CI provider` tree Copier keeps: `.github/`, `.gitlab/`, or `.forgejo/`                                             |
| `q005_use_python`      | `false`  | `python`, `ruff`, `ty`, and `uv`; `pyproject.toml`; Ruff checks                                                         |
| `q005_use_rust`        | `false`  | `rust` (`clippy`, `rustfmt`), `cargo:cargo-edit`, and `mr-boxington`; `Cargo.toml` and `src/lib.rs`                     |
| `q001_use_typst`       | `false`  | `typst`, `tinymist`, and `typstyle`; Typst lint and format checks                                                       |
| `q001_use_docs`        | `false`  | The Docs stack: `zensical.toml`, `docs/src/`, `zensical-docs.toml`, and the docs workflow                               |
| `q010_use_ai`          | `false`  | Capa-managed agent instructions and skills: `AGENTS.md`, `CLAUDE.md`, `.config/capa/`, `.agents/skills/`, and `ai.toml` |
| `q010_use_taste_skill` | `false`  | The taste skill: `ui-design.md` and `ui-design.toml` (only prompted when `q010_use_ai` is `true`)                       |
| `q010_use_orca`        | `false`  | `orca.yaml` and `.worktreeinclude` for Orca-managed worktrees                                                           |

## Language stacks

- **Python (`q005_use_python`)** adds `.config/mise/conf.d/python.toml` with `python`, `ruff`, `ty`, and `uv` (with `deps.uv.auto = true`), plus `pyproject.toml` and Ruff checks in `.config/hk.pkl`.
- **Rust (`q005_use_rust`)** adds `.config/mise/conf.d/rust.toml` with `rust` (`clippy` and `rustfmt`), `cargo:cargo-edit`, and `mr-boxington`, plus `Cargo.toml`, `src/lib.rs`, and Cargo checks.
- **Typst (`q001_use_typst`)** adds `.config/mise/conf.d/typst.toml` with `typst`, `tinymist`, and `typstyle`, and Typst lint and format checks.

## Docs stack (`q001_use_docs`)

Enable with `-d q001_use_docs=true` (default is `false`) to add a Zensical Docs site to your generated repository:

- Adds `.config/mise/conf.d/zensical-docs.toml`, which pins `pypi:zensical` and provides `mise run docs` for `zensical serve`.
- Adds `zensical.toml` with `docs_dir = "docs/src"` and a starter `docs/src/index.md`; set `site_url` to the published URL.
- Adds the docs workflow for the chosen `CI provider` (`.github/workflows/docs.yml`, `.gitlab/workflows/docs.yml`, or `.forgejo/workflows/docs.yml`).

## AI and Orca stacks

- **Capa AI (`q010_use_ai`)** adds `AGENTS.md`, `CLAUDE.md`, `.config/capa/`, `.agents/skills/`, and `.config/mise/conf.d/ai.toml` (pins `capa` and provides `mise run ai-setup`).
- **Taste skill (`q010_use_taste_skill`)** is available when `q010_use_ai=true`. It adds `.config/capa/instructions/ui-design.md` and `.config/mise/conf.d/ui-design.toml`.
- **Orca (`q010_use_orca`)** adds `orca.yaml` and `.worktreeinclude` for Orca-managed worktrees.

## The `CI provider` choice

`q000_ci` chooses the `CI provider`, and therefore which tree Copier keeps (`github`, `gitlab`, or `forgejo`). Copier excludes the other trees, including their workflow files and per-provider fragments, so a generated project contains one CI system and not three. MegaLinter ships for every provider: a GitHub Actions workflow, a GitLab CI job, or a Forgejo workflow.

## Why Docs source lives under `docs/src`

Zensical's default `docs_dir` is `docs`, which would ingest non-site material stored under `docs/` (such as agent notes or plugin directories). Setting `docs_dir = "docs/src"` in the root `zensical.toml` and in `template/zensical.toml.jinja` keeps the **Docs source** isolated from everything else under `docs/` and lets CI workflows filter cleanly on `docs/src/**`.

This is a deliberate structural choice, recorded in [ADR 0001: Docs source lives under `docs/src`](https://github.com/MRDGH2821/copier-mr-mise/blob/main/docs/adr/0001-docs-source-under-docs-src.md). The same setting ships in generated projects when `q001_use_docs` is enabled, so a project's Docs site cannot accidentally absorb its other `docs/` content.

## Why generated projects ship without a committed `mise.lock`

The template repository root keeps a committed mise lockfile (`mise.lock`, checked in at `.config/mise/mise.lock`) and lock sidecars under `.config/mise/locks/` so its own installs are reproducible. Generated projects do not ship those artifacts.

A lockfile records one resolved graph. The template's graph describes the template's own tools, not the answers of a particular generated project: a Python project and a Rust project resolve different tools and dependencies. Committing a template lockfile would put a stale pinned graph into every new project, and `copier update` would have to reconcile it with the project's own changes.

Instead, generated projects start unlocked and build their own lock locally:

- `mise install` installs the tools configured in `.config/mise/config.toml`. Because that file sets `lockfile = true`, mise also creates `.config/mise/mise.lock` and keeps it up to date.
- `mise lock` resolves the configured tools and writes or refreshes the lockfile without installing anything.
- `mise lock --check` verifies that the lockfile is current without changing it.
- `mise install --locked` installs exactly what the lockfile records and fails when an entry is missing, which CI can use for reproducible installs.

This is recorded in [ADR 0002: No mise lockfile in the Copier template](https://github.com/MRDGH2821/copier-mr-mise/blob/main/docs/adr/0002-no-template-mise-lockfile.md). Template docs CI installs with unlocked mise, the same pattern as `mise-check`. A project that wants reproducible builds can commit the lockfile it generates; the template does not impose one on generated projects.

## Where to go next

Start with [How the Template Works](architecture.md) for the layered stack, then [Enable or Toggle Optional Stacks](../how-to/enable-optional-stacks.md) for setup steps. The [GLOSSARY](https://github.com/MRDGH2821/copier-mr-mise/blob/main/GLOSSARY.md) defines the shared vocabulary.
