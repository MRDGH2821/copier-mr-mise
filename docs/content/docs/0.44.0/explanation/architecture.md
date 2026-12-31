---
description: How mise, hk, Cocogitto, MegaLinter, and Copier fit together in
  generated projects and this repository.
slug: 0.44.0/explanation/architecture
title: How the Template Works
---

A repository generated from `copier-mr-mise` is a small set of layers. Each layer has one job, and the layers meet at explicit seams. This page explains why the generated tree looks the way it does, and how `copier update` keeps it aligned with the template as the template improves.

## The end-user stack

| Layer                                  | Owns                                               | You meet it as                                                                 |
| :------------------------------------- | :------------------------------------------------- | :----------------------------------------------------------------------------- |
| `mise`                                 | Runtime and tool versions, and task orchestration  | `.config/mise/config.toml` and `.config/mise/conf.d/*.toml`; `mise run <task>` |
| `hk`                                   | Fast local Git hooks and the format/check pipeline | `.config/hk.pkl`; the `pre-commit`, `pre-push`, and `commit-msg` hooks         |
| Cocogitto + `git-cliff`                | Conventional Commits, versioning, and changelogs   | `cog.toml`, `CHANGELOG.md`, and `cog bump`                                     |
| MegaLinter and `CI provider` workflows | Broad CI enforcement                               | `.github/workflows/`, `.gitlab/workflows/`, or `.forgejo/workflows/`           |

### `mise` — runtime and tool versions, and task orchestration

`mise` decides which tool versions a project uses. It reads `.config/mise/config.toml` and the modular fragments under `.config/mise/conf.d/`, and pins the exact version of every CLI and runtime (`python`, `rust`, `bun`, and the linters and formatters). Each Copier option adds or removes the fragments that supply its tools.

`mise` also runs tasks, such as `mise run check`, `mise run format` (`fmt`), and, when `q001_use_docs` is enabled, `mise run docs`. A `postinstall` hook runs `hk install --mise`, so installing tools with `mise install` also wires up the Git hooks.

`mise` resolves and installs versions; it does not run the checks itself. `hk` does.

### `hk` — fast local Git hooks and the format/check pipeline

`hk` reads `.config/hk.pkl`, a Pkl configuration that groups checks into steps:

- Formatting: `rumdl`, `pkl`, `tombi`, `ryl`, `cargo fmt`, and `ruff format`, plus the Bun formatter for TypeScript.
- Linting: `cspell`, `typos`, `ls-lint`, `editorconfig-checker`, `betterleaks`, `ty`, `clippy`, and `cargo check`.
- Repository checks: merge-conflict detection, executable-bit checks, placeholder detection, and Markdown table sorting.

The same configuration wires the `pre-commit`, `pre-push`, and `commit-msg` Git hooks. The `commit-msg` hook enforces Conventional Commits through Cocogitto. Running `hk check` locally gives the same fast feedback that the `CI provider` runs in CI, before you push.

### Cocogitto + `git-cliff` — Conventional Commits, versioning, and changelogs

Cocogitto (`cog`) enforces the commit convention and drives releases. `git-cliff` generates `CHANGELOG.md` from the commit history. `cog bump` updates the version manifests (`bun pm version`, `uv version`, or `cargo set-version`, depending on the enabled stacks) and regenerates the changelog; a signed tag is created afterwards.
Commit scopes such as `copier`, `mise`, `hk`, and `megalinter` come from `cog.toml`.

### MegaLinter and `CI provider` workflows — broad CI enforcement

MegaLinter runs a broad set of linters in the workflow for your chosen `CI provider` (`github`, `gitlab`, or `forgejo`). It is the safety net that runs on pull requests and pushes, including checks that are slow or need a full filesystem. Action and workflow SHAs and container image digests in both root and `template/` workflows are pinned and updated by `refpinner` so the pipeline is reproducible.

Local `hk` checks are fast and targeted; MegaLinter is broader and slower. Together they cover the common cases before review and catch the rest in CI.

## How Copier keeps the project aligned

When you scaffold a repository, Copier records your answers in `.copier-answers.yml`, along with the template commit it used. Later, `copier update` re-renders the template at a newer version with those answers, runs the `_migrations` defined in `copier.yml`, and writes the changed files. Your own edits are preserved where they do not conflict; conflicts are yours to resolve.

That is the main reason the template stays a single source of truth: the root repository and
`template/` are two views of the same configuration. Changes tested in the root flow to new
projects immediately and to existing projects on their next `copier update`.

For contributors, [Test and Sync Template Changes](/copier-mr-mise/0.44.0/how-to/maintain-template/) covers the
root-vs-`template/` diff task, render tests, and the full check suite.

## The `.config/` directory convention

Generated repositories keep the project root tidy: the project's own files (`README.md`, `pyproject.toml` or `Cargo.toml`, `.gitignore`, and the CI tree) sit at the top level, while tool configuration lives under `.config/`.
The template's own `README` recommends the same approach for projects that read their own configuration: support resolving it from a project-level `.config/` directory (for example `.config/<project-name>.toml`) alongside any other location you accept.
It keeps consumers' repo roots tidy and follows an emerging cross-ecosystem convention:

- <https://github.com/numtide/prj-spec> — project directory specification
- <https://dot-config.github.io/> — the `.config/` directory convention
- <https://github.com/pi0/config-dir> — reference implementation for resolving it

Every tool in the generated project has one obvious home there: `mise` and its fragments, `hk`, and the linter and spell-check configurations. That is why adding a stack adds a file under `.config/mise/conf.d/` rather than a new file at the repository root.

## Where to go next

- [GLOSSARY.md](https://github.com/MRDGH2821/copier-mr-mise/blob/main/GLOSSARY.md) — the shared vocabulary for this project, including `Docs site`, `Docs source`, and `Docs stack`.
- [Design of Optional Stacks](/copier-mr-mise/0.44.0/explanation/optional-stacks/) — why each optional bundle is self-contained.
- [ADR 0001: Docs source lives under `docs/src`](https://github.com/MRDGH2821/copier-mr-mise/blob/main/docs/adr/0001-docs-source-under-docs-src.md)
- [ADR 0002: No mise lockfile in the Copier template](https://github.com/MRDGH2821/copier-mr-mise/blob/main/docs/adr/0002-no-template-mise-lockfile.md)
- [ADR 0004: Docs source layout is engine-specific](https://github.com/MRDGH2821/copier-mr-mise/blob/main/docs/adr/0004-docs-source-layout-per-engine.md)
