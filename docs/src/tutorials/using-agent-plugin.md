# Use the Agent Plugin

This tutorial installs `tag-message` and `prepare-release`, then uses them to draft a release tag note and prepare a release branch.

A generated project and this template repository install those skills with the same command. The Capa configuration that names the source is different.

## Prerequisites

- An agent that Capa [supports](https://capa.sh/resources/providers/).
- [`mise`](https://mise.jdx.dev/) is installed.
- The Git working tree is clean (`git status --porcelain` is empty) before you prepare a release.
- In a generated project, `q010_use_ai` is `true`, so `.config/capa/config.yaml` and `.config/mise/conf.d/ai.toml` exist.

## 1. Install the skills in a generated project

For these two skills, a generated `.config/capa/config.yaml` loads one GitHub plugin. It does not list local paths for `tag-message` or `prepare-release`:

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

`ai-setup` runs `capa install --yes`. Capa reads that GitHub plugin and installs `tag-message` and `prepare-release` into `.agents/skills/`.

The generated project does not contain `plugins/copier-mr-mise/`. Copier does not copy that directory.

Restart the agent session after the install so it loads the new skills.

## 2. Install the skills in this template repository

This repository is the Copier template, not a generated project. Its `.config/capa/config.yaml` points at local directories for these two skills:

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

The skill uses four steps:

1. Choose **release** or **pre-release**. Release uses `cog bump --auto` and the branch `chore/release-<version>`. Pre-release uses `cog bump --auto --pre` (optional pattern) and the branch `chore/pre-release-<version>`. The skill runs the bump command with `--dry-run` to get `<version>`.
2. It creates that branch from the current branch. When `HEAD` is detached, the base branch is `main`.
3. It runs `tag-message` and shows the mode, the base branch, `<version>`, the branch name, and the drafted message.
4. It asks you to confirm before it runs the bump with `--annotated`, pushes the refs, and opens a pull request.

## Next steps

- Read [Bump a release](../how-to/bump-release.md) for the `cog bump` commands and the `cog.toml` hooks in a generated project.
- Read [Tools, tasks, and hooks](../reference/tooling-and-tasks.md) for the hook list.
