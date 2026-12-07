---
description: Prepare a pre-release branch, tag message, version bump, and PR.
disable-model-invocation: true
name: prepare-pre-release
---

# Prepare pre-release

Create a pre-release branch from the active base branch, draft the release tag annotation, and offer to bump the version and open a PR or stacking PR.

## Steps

1. **Determine the base branch and target pre-release version**.
   - Check `git status --porcelain`; if uncommitted changes exist, report them and stop.
   - Record the base branch from `git symbolic-ref --quiet --short HEAD`, falling back to `main` when `HEAD` is detached.
   - If the user supplied a pre-release pattern or value (such as `beta.*` or `rc.1`), pass `--pre <pattern>`; otherwise pass `--pre` so `cog` uses `cog.toml`.
   - Run `cog bump --auto --pre [<pattern>] --dry-run` and capture `<version>` verbatim (including any configured `tag_prefix`, e.g. `v0.34.0-alpha.1`); if it fails or returns empty output, report the error and stop.

2. **Create the pre-release branch**.
   - If `chore/pre-release-<version>` already exists, report that and stop.
   - Create and check out `chore/pre-release-<version>` from the recorded base branch.

3. **Draft the Git tag message**.
   - Invoke the `tag-message` skill to draft an annotated SemVer tag message.
   - Show the user the recorded base branch, derived `<version>`, created branch `chore/pre-release-<version>`, and drafted tag message.

4. **Offer to bump the version and open a PR**.
   - Ask the user for confirmation before running `cog bump`, pushing refs, or creating a PR:
     - **Version bump**: Inspect `cog.toml` hooks and run `cog bump --auto --pre [<pattern>] --annotated "<tag-message>"`. If `post_bump_hooks` replaces the tag without `-m`, preserve the annotation when signing (`git tag <version> <version>^{} --force --sign -m "<tag-message>"`).
     - **Push and PR**: Push `chore/pre-release-<version>` (and push `<version>` when confirmed; when the base branch is not `main`, confirm whether to push the tag now or wait until targeting `main`). Open a PR targeting the recorded base branch (a regular PR when base is `main`, or a stacking PR otherwise).
