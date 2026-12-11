# Bump a Release

Both this template repository and generated projects use [Cocogitto](https://docs.cocogitto.io/) (`cog`) to calculate semantic versions from Conventional Commits, update manifests, regenerate `CHANGELOG.md`, and create signed release tags.

## Before You Bump

1. Inspect `cog.toml` in the repository root to review `pre_bump_hooks` and `post_bump_hooks`.
2. Ensure your working tree is clean and your commit history passes `cog check`.
3. Confirm GPG or SSH commit/tag signing is configured, because `post_bump_hooks` runs `git tag {{version_tag}} {{version_tag}}^{} --force --sign`.

## Run `cog bump`

Let Cocogitto determine the next version automatically from commits since the latest `v`-prefixed tag:

```sh
mise exec cocogitto -- cog bump --auto
```

Or specify a bump level (`--major`, `--minor`, `--patch`, or `--pre` for `alpha.*` prereleases):

```sh
mise exec cocogitto -- cog bump --minor
```

## What `cog.toml` Runs Automatically

=== "Generated Projects"

    `pre_bump_hooks` updates `package.json` (and enabled language manifests), regenerates `CHANGELOG.md`, and formats it:

    1. `bun pm version {{version}} --no-git-tag-version`
    2. `cargo set-version {{version}}` (when `use_rust=true`)
    3. `uv version {{version}} --no-sync` (when `use_python=true`)
    4. `bunx git-cliff -o CHANGELOG.md --tag {{version_tag}}`
    5. `hk fix CHANGELOG.md`

=== "Template Repository (`copier-mr-mise`)"

    `pre_bump_hooks` updates the template package, `hk` template, and plugin versions alongside `CHANGELOG.md`:

    1. `bun pm version {{version}} --no-git-tag-version`
    2. `bun run bump:hk-template {{version}}`
    3. `bun run bump:plugin {{version}}`
    4. `bunx git-cliff -o CHANGELOG.md --tag {{version_tag}}`
    5. `hk fix CHANGELOG.md`

After creating the bump commit, `post_bump_hooks` force-signs the `v`-prefixed Git tag.

> **Valid commit scopes:** Consult `scopes` in `cog.toml` (or the [Tools, Tasks, and Hooks Reference](../reference/tooling-and-tasks.md)) for allowed Conventional Commit scopes.
