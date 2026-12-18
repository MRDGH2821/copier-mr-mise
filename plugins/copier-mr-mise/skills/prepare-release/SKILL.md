---
description: Prepare a release or pre-release branch, tag message, version bump, and PR.
disable-model-invocation: true
name: prepare-release
---

# Prepare release

Create a release or pre-release branch from the active base branch, draft the release tag annotation, and offer to bump the version and open a PR or stacking PR.

## Steps

1. **Determine release mode, base branch, and target version**.
   - Check `git status --porcelain`; if uncommitted changes exist, report them and stop.
   - Determine whether this is a **release** or **pre-release**: if the user did not already specify one (or a pre-release pattern such as `beta.*` or `rc.1`), ask whether they want a release or pre-release (and an optional pre-release pattern, defaulting to `cog.toml`'s `pre`).
   - Record the base branch from `git symbolic-ref --quiet --short HEAD`, falling back to `main` when `HEAD` is detached.
   - Select the bump command and branch prefix for the chosen mode:
     - **Release**: `cog bump --auto`, branch `chore/release-<version>`.
     - **Pre-release**: `cog bump --auto --pre [<pattern>]`, branch `chore/pre-release-<version>`.
   - Run `<bump-command> --dry-run` and capture `<version>` verbatim (including any configured `tag_prefix`, e.g. `v0.34.0` or `v0.34.0-alpha.1`); if it fails or returns empty output, report the error and stop.

2. **Create the release branch**.
   - If `<branch>` already exists, report that and stop.
   - Create and check out `<branch>` from the recorded base branch.

3. **Draft the Git tag message**.
   - Invoke the `tag-message` skill to draft an annotated SemVer tag message.
   - Show the user the release mode, recorded base branch, derived `<version>`, created `<branch>`, and drafted tag message.

4. **Offer to bump the version and open a PR**.
   - Ask the user for confirmation before running `cog bump`, pushing refs, or creating a PR:
     - **Version bump**: Inspect `cog.toml` hooks and run `<bump-command> --annotated "<tag-message>"`. If `post_bump_hooks` replaces the tag without `-m`, preserve the annotation when signing (`git tag <version> <version>^{} --force --sign -m "<tag-message>"`). The bump commit and the version tag must target the **same commit**.
     - **Push and PR**: Push `<branch>` (and push `<version>` when confirmed; when the base branch is not `main`, confirm whether to push the tag now or wait until targeting `main`). Open a PR targeting the recorded base branch (a regular PR when base is `main`, or a stacking PR otherwise).
     - **Protected `main`**: The bump lands only via that release PR. Never push a bump commit directly to protected `main`, and do not use anodizer auto-tag / `tag --push` onto protected `main`.
     - **Early tag**: Pushing the `v*` tag before the release PR merges is allowed. Prefer a **merge commit** so `main` keeps the tagged commit; after a squash or rebase merge, **retarget** the tag to the commit that landed on `main`.
     - **Rust CLI Release**: When the project ships Rust CLI Release, that workflow runs on the `v*` tag push only. It publishes forge assets from the tagged commit; it does not create the bump or the tag.

## Protected main and tags

- Version bumps travel on a release PR under protected `main`.
- The bump and the tag share one commit.
- Early tag push is optional; use merge-commit or retarget after squash/rebase.
- Do not instruct anodizer (or similar) to auto-tag or push bumps onto protected `main`.
