# Use the Agent Plugin

In this tutorial, you will install the `copier-mr-mise` agent plugin skills (`tag-message` and `prepare-release`) and use them to draft a release tag annotation and prepare a release branch.

## Prerequisites

- An AI coding assistant supported by Capa (`antigravity`, `claude-code`, or `codex`).
- `mise` installed and a clean Git working tree (`git status --porcelain` is empty).
- In a generated project, `use_ai=true` enabled so `.config/capa/config.yaml` and `.config/mise/conf.d/ai.toml` are present.

## 1. Install the plugin skills

Run `ai-setup` from the repository root (this runs `capa install --yes`, which installs `tag-message` and `prepare-release` from `plugins/copier-mr-mise/skills/` into `.agents/skills/`):

```sh
mise run ai-setup
```

Restart your agent session if it was already open so it picks up the newly installed skills.

## 2. Draft an annotated tag message (`/tag-message`)

Ask your agent to draft a release annotation, or invoke `/tag-message` directly:

```text
/tag-message
```

The `tag-message` skill locates the highest-precedence reachable SemVer tag from `HEAD`, inspects `<previous-tag>..HEAD`, and outputs a one- or two-line summary without modifying local or remote tags.

> **When no commits or tags exist:** If there are no reachable SemVer tags or zero commits since the last tag, `tag-message` reports that and stops.

## 3. Prepare a release (`/prepare-release`)

Because `prepare-release` sets `disable-model-invocation: true`, invoke it explicitly as a slash command:

```text
/prepare-release
```

The skill walks you through four steps:

1. **Choose mode & dry-run:** Prompts for **release** (`cog bump --auto`, branch `chore/release-<version>`) or **pre-release** (`cog bump --auto --pre [<pattern>]`, branch `chore/pre-release-<version>`), then runs `--dry-run` to derive `<version>`.
2. **Create the branch:** Checks out the new release branch from your active base branch.
3. **Draft the tag message:** Invokes `tag-message` and shows you the release mode, base branch, derived `<version>`, branch name, and drafted message.
4. **Confirm bump & PR:** Asks for your confirmation before running `<bump-command> --annotated "<tag-message>"`, preserving the signed tag annotation, pushing refs, and opening a PR.

## Next Steps

- Review [Bump a Release](../how-to/bump-release.md) for manual `cog bump` commands and `cog.toml` hook details.
- See [Tools, Tasks, and Hooks](../reference/tooling-and-tasks.md) for the plugin inventory.
