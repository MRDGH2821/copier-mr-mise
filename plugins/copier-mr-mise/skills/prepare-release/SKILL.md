---
description: Prepare a release branch, tag message, version bump, and PR.
disable-model-invocation: true
name: prepare-release
---

# Prepare release

Create a release branch from the active base branch, draft the release tag annotation, and offer to bump the version and open a PR or stacking PR.

## Steps

1. **Determine the base branch and target version**.
   - Check `git status --porcelain`; if uncommitted changes exist, report them and stop.
   - Record the base branch from `git symbolic-ref --quiet --short HEAD`, falling back to `main` when `HEAD` is detached.
   - Run `cog bump --auto --dry-run` and capture `<version>` verbatim; if it fails or returns empty output, report the error and stop.

2. **Create the release branch**.
   - Create and check out `chore/release-<version>` from the recorded base branch.
   - If `chore/release-<version>` already exists, report that and stop.

3. **Draft the Git tag message**.
   - Invoke the `tag-message` skill to draft an annotated SemVer tag message.
   - Show the user the recorded base branch, derived `<version>`, created branch `chore/release-<version>`, and drafted tag message.

4. **Offer to bump the version and open a PR**.
   - Ask the user for confirmation before running `cog bump`, pushing refs, or creating a PR:
     - **Version bump**: Inspect `cog.toml` hooks and run `cog bump --auto --annotated "<tag-message>"`. If `post_bump_hooks` replaces the tag without `-m`, preserve the annotation when signing (`git tag <version> <version>^{} --force --sign -m "<tag-message>"`).
     - **Push and PR**: Push `chore/release-<version>` (and push `<version>` when confirmed; when the base branch is not `main`, confirm whether to push the tag now or wait until targeting `main`). Open a PR targeting the recorded base branch (a regular PR when base is `main`, or a stacking PR otherwise).
