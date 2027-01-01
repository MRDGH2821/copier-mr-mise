---
description: Use Cocogitto and git-cliff to bump versions, update CHANGELOG.md, and create signed release tags.
title: Bump a Release
---

A generated project uses [Cocogitto](https://docs.cocogitto.io/) (`cog`) to pick the next version from Conventional Commits, and git-cliff to write `CHANGELOG.md`.

`cog.toml` sets `disable_changelog = true`. Cocogitto does not write the changelog. The `pre_bump_hooks` list runs `bunx git-cliff` instead. git-cliff reads `.config/cliff.toml`.

This page is for a generated project. It does not describe the bump hooks in the template repository.

## Before you bump

1. Read `pre_bump_hooks` and `post_bump_hooks` in the root `cog.toml`.
2. Make sure that the working tree is clean and that `cog check` passes.
3. Make sure that Git can sign tags. After the bump commit, `post_bump_hooks` runs `git tag {{version_tag}} {{version_tag}}^{} --force --sign`.
4. Set `[changelog].remote` in `cog.toml` to the Git host, for example `github.com`. Set `owner` and `repo` in each remote block of `.config/cliff.toml`. The [first-project tutorial](/copier-mr-mise/tutorials/first-project/) lists those fields.
5. If `docs/` exists, update the Docs source so it describes the upcoming signed tag. `docs/adr` and `docs/agents` do not count as Docs source updates.
6. If the project uses Starlight, freeze the upcoming Docs version on the release branch before `prepare-release` bumps manifests.

`tag_prefix` is `v`. A release tag looks like `v0.1.0`.

## Freeze a Starlight Docs version

Do this on the release branch after the Next-release Docs source matches the upcoming tag's codebase.

1. Set `current.label` in `astro.config.mjs` to the upcoming signed tag.
2. Add the slug and label to the `starlight-versions` list. The slug is the tag without `v`. Keep every earlier signed `v*` entry.
3. Run `bun run docs:build`. The plugin copies the current Docs source into `docs/content/docs/<slug>/` and writes `docs/content/versions/<slug>.json`.
4. If a copied Markdown file lost its final newline, restore that newline.
5. Run `bun fmt` on the copied Docs version files if the repository format check requires it.
6. Commit those files on the release branch.

A generated Starlight project also documents these steps in `docs/content/docs/how-to/keep-starlight-docs-versions.md`.

## Run cog bump

From the generated repository, let Cocogitto choose the next version from commits since the latest `v` tag:

```sh
mise exec cocogitto -- cog bump --auto
```

Or choose the level:

```sh
mise exec cocogitto -- cog bump --minor
```

`--major` and `--patch` are the other levels. One of `--auto`, `--major`, `--minor`, `--patch`, or `--version` is required.

For a pre-release, add `--pre`. With no value, Cocogitto uses `pre` from `cog.toml`, which is `alpha.*`:

```sh
mise exec cocogitto -- cog bump --auto --pre
```

## What cog.toml runs

`pre_bump_hooks` runs in this order:

1. `echo 'bumping from {{latest_tag|0.0.0}} to {{version_tag|0.0.1}}'`
2. `bun pm version {{version}} --no-git-tag-version`
3. `cargo set-version {{version}}`, only when `q005_use_rust` is `true`
4. `uv version {{version}} --no-sync`, only when `q005_use_python` is `true`
5. `bunx git-cliff -o CHANGELOG.md --tag {{version_tag}}`
6. `hk fix CHANGELOG.md`

`post_bump_hooks` then force-signs the `v` tag:

```text
git tag {{version_tag}} {{version_tag}}^{} --force --sign
```

Allowed Conventional Commit scopes are the `scopes` list in `cog.toml`.

## After the bump

If the project uses Starlight, keep the frozen Docs version unchanged unless you are restoring what that tag's codebase did. Update the Next-release Docs source on the same release branch so later work describes the next release.

`prepare-release` checks `docs/` commits and, for Starlight, the upcoming Docs version files. If those files are missing, it stops and asks whether to freeze that Docs version or continue. It does not copy Docs source and does not run `accuracy-verifier`. Use `accuracy-verifier` when you need to check Docs claims against the matching codebase.

After a signed pre-release `v*` tag, ask which next signed tag the Next-release Docs source must describe.
