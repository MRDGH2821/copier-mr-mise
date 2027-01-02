---
description: Prepare a release or pre-release branch, tag message, version bump, and PR.
disable-model-invocation: true
name: prepare-release
---

# Prepare release

Create a release or pre-release branch from the active base branch, check Docs source when `docs/` exists, draft the release tag annotation, and offer to bump the version and open a PR or stacking PR.

This skill bumps manifests. It does not copy Docs source and does not run `accuracy-verifier`.

## Steps

1. **Determine release mode, base branch, and target version**.
   - Check `git status --porcelain`; if uncommitted changes exist, report them and stop.
   - Determine whether this is a **release** or **pre-release**: if the user did not already specify one (or a pre-release pattern such as `beta.*` or `rc.1`), ask whether they want a release or pre-release (and an optional pre-release pattern, defaulting to `cog.toml`'s `pre`).
   - Record the current branch from `git symbolic-ref --quiet --short HEAD`, falling back to `main` when `HEAD` is detached. For a new release, use it as the base branch.
   - Select the bump command and branch prefix for the chosen mode:
     - **Release**: `cog bump --auto`, branch `chore/release-<version>`.
     - **Pre-release**: `cog bump --auto --pre [<pattern>]`, branch `chore/pre-release-<version>`.
   - Run `<bump-command> --dry-run` and capture `<version>` verbatim (including any configured `tag_prefix`, e.g. `v0.34.0` or `v0.34.0-alpha.1`); if it fails or returns empty output, report the error and stop. Form `<branch>` from the selected prefix and version, applying the project's branch naming rules.

2. **Create or resume the release branch**.
   - Run `sh <skill-directory>/scripts/branch-action.sh '<branch>'` in the project root. If it fails, report its error and stop.
   - If it prints `resume`, stay on the current release branch. Ask the user for the original base branch and record it for the PR.
   - If it prints `create`, create and check out `<branch>` from the recorded base branch.

3. **Check Docs source when `docs/` exists**.
   - Skip this step when `docs/` is absent.
   - Find the latest signed `v*` tag with `git tag -l 'v*' --sort=-v:refname` and `git verify-tag`. Ignore unsigned tags.
   - Select Docs source paths: for Starlight use `docs/content/docs`, `docs/assets`, and `docs/public`, excluding frozen version directories with `:(exclude,glob)docs/content/docs/[0-9]*/**`; for Zensical use `docs/src`. For another Docs engine, ask the user which paths contain its Docs source.
   - List commits touching those paths. If a signed `v*` tag exists, use `git log <tag>..HEAD -- <paths>`; otherwise use `git log --since='36 hours ago' -- <paths>`. Include the Starlight exclusion pathspec when applicable.
   - If that list is empty, show a clear alert that Docs source was not updated, then ask whether to continue or stop so the user can update docs. If the user chooses to update docs, stop.
   - If `astro.config.mjs` contains `starlight-versions`, derive `<slug>` by removing a leading `v` from `<version>`.
     If `docs/content/docs/<slug>/` or `docs/content/versions/<slug>.json` is missing, stop. Ask the user to freeze that Docs version on this branch, commit the files, and re-run this skill on the same branch.
     Point at `CONTRIBUTING.md` and, when present, `.config/capa/rules/versioned-docs.md`.
     Suggest `accuracy-verifier` for claim checks. Do not copy Docs source.
   - After a signed pre-release `v*` tag, ask which next signed tag the Next-release Docs source must describe.

4. **Draft the Git tag message**.
   - Invoke the `tag-message` skill to draft an annotated SemVer tag message.
   - Show the user the release mode, recorded base branch, derived `<version>`, created `<branch>`, and drafted tag message.

5. **Offer to bump the version and open a PR**.
   - Ask the user for confirmation before running `cog bump`, pushing refs, or creating a PR:
     - **Version bump**: Inspect `cog.toml` hooks and run `<bump-command> --annotated "<tag-message>"`. If `post_bump_hooks` replaces the tag without `-m`, preserve the annotation when signing (`git tag <version> <version>^{} --force --sign -m "<tag-message>"`).
     - **After the bump**: If Starlight versioning is configured, remind the user to update the Next-release Docs source on this same release branch before the release PR.
     - **Push and PR**: Push `<branch>` (and push `<version>` when confirmed; when the base branch is not `main`, confirm whether to push the tag now or wait until targeting `main`). Open a PR targeting the recorded base branch (a regular PR when base is `main`, or a stacking PR otherwise).
