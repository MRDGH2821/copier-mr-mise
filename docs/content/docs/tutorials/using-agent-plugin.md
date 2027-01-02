---
description: Install and use the copier-mr-mise agent plugin skills via Capa in a generated project or this template repository.
title: Use the Agent Plugin
---

This tutorial installs `tag-message`, `prepare-release`, `file-copier-mr-mise-feedback`, `update-repo-metadata`, and `which-skill`, then uses them to draft a release tag note, prepare a release branch, file template feedback, update repository metadata, and recommend installed skills.

A generated project and this template repository install those skills with the same command. The Capa configuration that names the source is different.

## Prerequisites

- An agent that Capa [supports](https://capa.sh/resources/providers/).
- [`mise`](https://mise.jdx.dev/) is installed.
- The Git working tree is clean (`git status --porcelain` is empty) before you prepare a release.
- In a generated project, `q010_use_ai` is `true`, so `.config/capa/config.yaml` and `.config/mise/conf.d/ai.toml` exist.

## 1. Install the skills in a generated project

For these five skills, a generated `.config/capa/config.yaml` loads one GitHub plugin. It does not list local paths for `tag-message`, `prepare-release`, `file-copier-mr-mise-feedback`, `update-repo-metadata`, or `which-skill`:

```yaml
- def:
    description: Agent skills for copier-mr-mise projects.
    repo: MRDGH2821/copier-mr-mise::plugins/copier-mr-mise
  id: copier-mr-mise
  type: github
```

Run this command from the repository root:

```sh
mise run ai-setup
```

`ai-setup` runs `capa install --yes`. Capa reads that GitHub plugin and installs `tag-message`, `prepare-release`, `file-copier-mr-mise-feedback`, `update-repo-metadata`, and `which-skill` into `.agents/skills/`.

The generated project does not contain `plugins/copier-mr-mise/`. Copier does not copy that directory.

Restart the agent session after the install so it loads the new skills.

## 2. Install the skills in this template repository

This repository is the Copier template, not a generated project. Its `.config/capa/config.yaml` points at local directories for these five skills:

<!-- jscpd:ignore-start -->

```yaml
- def:
    path: plugins/copier-mr-mise/skills/tag-message
  id: tag-message
  type: local
- def:
    path: plugins/copier-mr-mise/skills/prepare-release
  id: prepare-release
  type: local
- def:
    path: plugins/copier-mr-mise/skills/file-copier-mr-mise-feedback
  id: file-copier-mr-mise-feedback
  type: local
- def:
    path: plugins/copier-mr-mise/skills/update-repo-metadata
  id: update-repo-metadata
  type: local
- def:
    path: plugins/copier-mr-mise/skills/which-skill
  id: which-skill
  type: local
```

<!-- jscpd:ignore-end -->

`mise run ai-setup` is still `capa install --yes`. Here Capa reads those local paths. Do not copy this local layout into a generated project. A generated project uses the GitHub plugin in the previous section.

## 3. Draft an annotated tag message

Ask the agent to draft a release note, or run the slash command:

```text
/tag-message
```

The skill finds the highest-precedence SemVer tag that `HEAD` can reach. It reads the commits in `<previous-tag>..HEAD`. It prints a one-line or two-line summary. It does not change local or remote tags.

When no reachable SemVer tag exists, or the range has no commits, the skill reports that and stops.

## 4. Prepare a release

The skill sets `disable-model-invocation: true`. Start it with the slash command:

```text
/prepare-release
```

The skill uses five steps:

1. Choose **release** or **pre-release**. Release uses `cog bump --auto` and the branch `chore/release-<version>`. Pre-release uses `cog bump --auto --pre` (optional pattern) and the branch `chore/pre-release-<version>`. The skill runs the bump command with `--dry-run` to get `<version>` and applies the project's branch naming rules.
2. Run `scripts/branch-action.sh` to create or resume `<branch>`. When resuming an existing release branch, it asks for the original base branch to use for the pull request. When `HEAD` is detached on a new release, the base branch is `main`.
3. Check Docs source when `docs/` exists: list commits touching Docs source since the latest signed `v*` tag (or the last 36 hours if none exist). For Starlight projects with `starlight-versions`, it verifies that `docs/content/docs/<slug>/` and `docs/content/versions/<slug>.json` exist before continuing.
   It does not copy Docs source or run `accuracy-verifier`. After a signed pre-release `v*` tag, it asks which next signed tag the Next-release Docs source must describe.
4. Run `tag-message` and show the release mode, base branch, `<version>`, branch name, and drafted message.
5. Ask you to confirm before running `cog bump --annotated`, pushing refs, and opening a pull request. For Starlight projects, it reminds you to update the Next-release Docs source on the same release branch after the bump.

## 5. File template feedback

The skill sets `disable-model-invocation: true`. Start it with the slash command:

```text
/file-copier-mr-mise-feedback
```

The skill drafts and files feedback issues against `MRDGH2821/copier-mr-mise`:

1. It reads `.copier-answers.yml` with a strict allowlist (`_commit` and non-identifying `q*` boolean/choice flags), omits identifying fields and unknown keys by default, and scrubs secrets and private paths from logs and config snippets.
2. When `gh` is available and authenticated, it searches open issues in `MRDGH2821/copier-mr-mise` for duplicates. When `gh` is unavailable or unauthenticated, it states that the remote duplicate check was skipped, prints ready-to-paste drafts and suggested `gh issue create -R MRDGH2821/copier-mr-mise --body-file <file>` commands, and stops.
3. It splits unrelated items into separate drafts formatted to match the bug report (`[BUG]: `) or feature request (`[REQUEST]: `) templates, separates verified facts from open design questions, and ends each draft with an `Assisted-by:` attribution trailer.
4. It asks for explicit approval before posting with `--body-file`, tries to apply `bug` or `enhancement` plus `needs-triage`, and falls back to creating the issue without labels if caller permissions block labeling.

## 6. Update repo metadata

The skill sets `disable-model-invocation: true`. Start it with the slash command:

```text
/update-repo-metadata
```

The skill proposes a description and merged topic list for the active **CI provider** (GitHub, GitLab, or Forgejo/Gitea):

1. It reads the remote URL and maintained files (`README.md`, manifests, tool configs), then fetches the current description and topics.
2. It merges topics by default (keeping relevant existing ones, adding grounded ones, and listing suggested removals) and enforces lowercase kebab-case limits.
3. It asks for explicit approval before updating remote metadata, then re-fetches to verify the result.
4. If the required CLI or token is missing or unauthenticated, it still drafts the proposal locally and prints ready-to-run command(s). If the update fails on permissions or auth, it reports the exact error and leaves the command for you to run.

## 7. Suggest an installed skill

The skill sets `disable-model-invocation: true`. Start it with the slash command:

```text
/which-skill <situation>
```

It reads only live YAML frontmatter from installed `SKILL.md` files across project, plugin-source, and user skill directories:

1. It classifies the task type, source, and artifact, then ranks **domain** skills ahead of **process** skills using an evidence gate.
2. It prints the top 1–3 matches with exact invocation forms (marking `disable-model-invocation: true` skills as `slash-only`) and a one-line reason, without auto-invoking or modifying files.
3. If no installed skill clears the evidence gate, it reports that and points to `/find-skills` (when installed) or `https://skills.sh/`. If `python3` is unavailable, it falls back to reading frontmatter with the host's file tools.

## Next steps

- Read [Bump a release](/copier-mr-mise/how-to/bump-release/) for the `cog bump` commands and the `cog.toml` hooks in a generated project.
- Read [Tools, tasks, and hooks](/copier-mr-mise/reference/tooling-and-tasks/) for the hook list.
