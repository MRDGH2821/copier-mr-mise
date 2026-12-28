# Enable or Toggle Optional Stacks

Enable an optional stack when you scaffold a repository, or toggle it later with `copier update`.

Pass `-d` (`--data`) on the Copier command. Each `use_*` question defaults to `false`.

## Language stacks

<!-- rumdl-disable MD046 -->

=== "Python"

    Enable with `-d q005_use_python=true`:

    - Adds `.config/mise/conf.d/python.toml`. That file pins `python`, `ruff`, `ty`, and `uv`, and it sets `deps.uv.auto = true`.
    - Adds `pyproject.toml`. On release, `cog bump` runs `uv version {{version}} --no-sync` when this stack is on.
    - Adds an hk `python` group in `.config/hk.pkl`: `ruff-format`, `ruff` (it depends on `ruff-format`), `ty`, and `uv_lock`.

=== "Rust"

    Enable with `-d q005_use_rust=true`:

    - Adds `.config/mise/conf.d/rust.toml`. That file pins `rust` with the `clippy` and `rustfmt` components, `cargo:cargo-edit`, and `mr-boxington`.
    - Adds `Cargo.toml` (package name, edition `2024`, version `0.0.0`) and a starter hello-world binary at `src/main.rs`. There is no `src/lib.rs`.
    - Adds an hk `rust` group: `cargo_fmt`, `cargo_check` (it depends on `cargo_fmt`), `cargo_clippy` (it depends on `cargo_check`), and `cargo_test`.
    - On release, `cog bump` runs `cargo set-version {{version}}` when this stack is on.

    With `q007_build_cli=true`, Copier also adds `.anodizer.yaml` with a top-level `crates:` entry for `q000_project_slug` at `path: "."`.

=== "Typst"

    Enable with `-d q004_use_typst=true`:

    - Adds `.config/mise/conf.d/typst.toml` with `typst`, `tinymist`, and `typstyle`.
    - Adds an hk `typst` group: `typstyle`, and `tinymist` (it depends on `typstyle`).

<!-- rumdl-enable MD046 -->

## Docs stack (`q001_use_docs`)

Enable with `-d q001_use_docs=true` to add a Docs stack to the generated repository.

### Starlight (`starlight`)

Choose with `-d q002_docs_engine=starlight` (default). It adds:

- `.config/mise/conf.d/starlight-docs.toml`, with `mise run docs` as `bun run docs:dev` and `node_modules/.bin` on `PATH`.
- Astro configuration at the root (`astro.config.mjs`, `tsconfig.json`, and Starlight scripts and dependencies in `package.json`), `docs/content.config.ts`, `docs/content/docs/index.mdx`, `docs/assets/`, `docs/public/favicon.svg`, and `tests/docs.test.ts`. Set `site` in place of `__FILL_ME_IN__` in `astro.config.mjs`.
- The Starlight docs workflow for the CI provider you chose: `.github/workflows/starlight-docs.yml`, `.gitlab/workflows/starlight-docs.yml`, or `.forgejo/workflows/starlight-docs.yml`.
- Run `mise run prepare` after copying to install dependencies and generate `bun.lock`, then commit `bun.lock`.

### Zensical (`zensical`)

Choose with `-d q002_docs_engine=zensical`. It adds:

- `.config/mise/conf.d/zensical-docs.toml`. That file pins `pypi:zensical` and defines `mise run docs` as `zensical serve`.
- `zensical.toml` with `docs_dir = "docs/src"` and a starter `docs/src/index.md`. Set `site_url` in place of `__FILL_ME_IN__`.
- The Zensical docs workflow for the CI provider you chose: `.github/workflows/zensical-docs.yml`, `.gitlab/workflows/zensical-docs.yml`, or `.forgejo/workflows/zensical-docs.yml`.

Existing Zensical projects updating with Copier answer `q002_docs_engine=zensical` to keep their current Docs engine.

## Capa (`q010_use_ai`)

Enable with `-d q010_use_ai=true`.

Copier copies these paths:

- `AGENTS.md`
- `CLAUDE.md`
- `.config/capa/`
- `.config/mise/conf.d/ai.toml`

Copier does not copy `.agents/skills/`. That directory is not in the template.

`ai.toml` defines `ai-setup` as `capa install --yes`. From the repository root, run:

```sh
mise run ai-setup
```

That command generates `.agents/skills/`. `deps.capabilities` in the same file runs `capa install --yes`. Its declared outputs are `.agents/skills/`, `.claude/`, `.codex/`, `.config/capa/capabilities.lock`, and `.mcp.json`.

The generated Capa configuration loads `tag-message`, `prepare-release`, `file-copier-mr-mise-feedback`, `update-repo-metadata`, and `suggest-skill` from the GitHub plugin `MRDGH2821/copier-mr-mise::plugins/copier-mr-mise`.
Invoke `/file-copier-mr-mise-feedback` explicitly to draft scrubbed feedback for `MRDGH2821/copier-mr-mise`; if `gh` is unavailable or unauthenticated, it skips the remote duplicate check and prints local drafts with suggested `gh issue create --body-file` commands.
The [agent plugin tutorial](../tutorials/using-agent-plugin.md) shows how that differs from this template repository.

## Taste skill (`q010_use_taste_skill`)

This question appears only when `q010_use_ai` is `true`. Enable it with `-d q010_use_taste_skill=true`.

Copier then keeps this footprint:

- `.config/mise/conf.d/ui-design.toml`, which pins the tool `npm:@google/design.md`.
- `.config/capa/instructions/ui-design.md`, and a local Capa agent `ui-design` that points at that file.
- An hk step named `design.md` in the markdown group. The check command is `designmd lint`. The glob is `DESIGN.md` and `**/DESIGN.md`.
- A Capa GitHub plugin with id `taste-skill` and repo `Leonxlnx/taste-skill`.

## Orca (`q010_use_orca`)

Enable with `-d q010_use_orca=true`.

Copier copies `orca.yaml` and `.worktreeinclude` to the repository root.

`orca.yaml` sets `setupAgentStartupPolicy` to `wait-for-setup`. Orca waits until the setup script succeeds before it starts the agent. The value sets startup order. It does not turn setup on or off.

The setup script runs these commands, in this order:

```sh
mise trust
mise install
mise run prepare
mise deps
```

`mise run prepare` is the `prepare` task in `.config/mise/config.toml`. That task runs `bun install`. `config.toml` overrides a task of the same name from `conf.d`.

`.worktreeinclude` names three environment files:

- `.env`
- `.env.local`
- `.envrc.local`

When Orca creates a worktree, it copies each listed file that exists in the primary checkout and that Git ignores. Each copy is a private file. The [Orca `orca.yaml` reference](https://orca.dev/docs/model/orca-yaml) defines the copy rules.

## Toggle a stack on an existing repository

Run `copier update` and answer the questions, or pass `-d` for one stack. Choose the Docs engine explicitly when enabling or keeping the Docs stack:

```sh
mise exec copier -- copier update -d q001_use_docs=true -d q002_docs_engine=starlight
```

Existing Zensical projects should pass `-d q002_docs_engine=zensical` (or answer `zensical` interactively). `copier update --defaults` applies the `starlight` default to the new engine question, so do not use `--defaults` on a Zensical project that should stay on Zensical.
