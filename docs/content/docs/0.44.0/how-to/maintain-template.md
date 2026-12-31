---
description: Compare root and template/ files, render test copies, update pinned
  CI refs, and run the repository check suite.
slug: 0.44.0/how-to/maintain-template
title: Test and Sync Template Changes
---

If you are contributing to `copier-mr-mise` itself, changes to shared tooling must stay aligned between the repository root and `template/`.

For full contributor setup, branch naming rules, and issue reporting guidelines, see [CONTRIBUTING.md](https://github.com/MRDGH2821/copier-mr-mise/blob/main/CONTRIBUTING.md).

## Compare Root and `template/` Files

Run the template diff task from the repository root:

```sh
mise run diff:template
```

This lists files unique to either tree and matching files that differ (excluding `.git`, dependencies, worktrees, and local caches). Like `diff`, it exits with status `1` when differences exist.

In Zed, you can also run the **diff: active file with template** task to open the active file and its `template/` (or `.jinja`) counterpart side by side in Meld.

## Render Test Copies

Validate Jinja syntax and conditional exclusions by rendering into temporary directories outside the repository:

<!-- jscpd:ignore-start -->

```sh
mise exec copier -- copier copy --defaults --skip-tasks --vcs-ref=HEAD \
  --data q000_project_name=TemplateCheck --data q000_ci=github \
  --data q010_use_ai=true --data q010_use_taste_skill=true \
  . ../copier-template-check-github
```

<!-- jscpd:ignore-end -->

Repeat with the affected combinations of `q000_ci`, `q001_use_docs`, `q002_docs_engine`, `q005_use_python`, `q005_use_rust`, `q007_build_cli`, `q004_use_typst`, `q010_use_ai`, `q010_use_taste_skill`, and `q010_use_orca`.

## Update Pinned CI References

Update pinned CI action SHAs and container image digests in both root and `template/` workflows with the maintainer task:

```sh
mise run update-ci-refs
```

`mise run uci` is an alias for the same task. It runs `refpinner update --write`, which edits matching workflow files in place and stays within the current major version by default (`--minor`).

To pass flags to `refpinner update` (such as `--major`, `--patch`, or `--help`), place them after `--`:

```sh
mise run update-ci-refs -- --help
```

The command requires network access; when offline (or passed `--offline`), it exits with status `2` and reports:

```text
refpinner: update needs network access and cannot run offline
```

## Bump Pinned Tools and Build Docs

Bump pinned root `mise` tools, upgrade `.config/mise/mise.lock`, and sync `template/` pins in one step:

```sh
mise run bump
```

Preview or build this repository's Starlight Docs site:

```sh
mise run docs
bun run docs:build
```

## Run Repository Checks

Before committing, run the doc-drift check and the full check suite:

```sh
bun run check:docs
mise run check
```

`bun run check:docs` checks structured documentation tables and local references against `copier.yml`, `mise` configs, `src/hk-hooks/MrHkHooks.pkl`, `template/.config/hk.pkl.jinja`, `cog.toml`, and `template/.config/capa/`.

`mise run check` regenerates and verifies `src/hk-hooks/MrHkHooks.pkl`, runs `hk test`, checks all files with `hk check --all --quiet` (which includes `template_checks.check-docs` and `sync-pins`), and validates commit history with `cog check`.
