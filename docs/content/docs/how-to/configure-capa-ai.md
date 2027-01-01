---
description: Enable, run, and customize the Capa AI stack in a generated project by editing sources under .config/capa/.
title: Configure the Capa AI Stack
---

The Capa AI stack turns one declarative configuration into the skills, rules, plugins, MCP servers, and hooks that your AI coding assistant uses. This guide explains how to enable it in a generated project, run its setup, and customize it by editing the sources under `.config/capa/` instead of the generated agent files.

It is a how-to guide for a generated project. It does not replace the upstream Capa documentation; see [External documentation](#external-documentation) for links.

## Before you start

Enable the stack when you create or update a project:

- `q010_use_ai=true` adds `.config/capa/`, `AGENTS.md`, `CLAUDE.md`, and `.config/mise/conf.d/ai.toml`.
- `q010_use_taste_skill=true` is available only when `q010_use_ai=true`. It adds the UI design instruction and the design documentation linter.

From the project root, the stack consists of:

| Path                          | Purpose                                                                                                                     |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `.config/capa/config.yaml`    | The capabilities definition: providers, agents, plugins, rules, MCP servers, and skills.                                    |
| `.config/capa/rules/`         | Bundled rule policies.                                                                                                      |
| `.config/capa/instructions/`  | Base and additional instruction sources.                                                                                    |
| `.config/mise/conf.d/ai.toml` | Pins `capa`, defines the `ai-setup` task, and declares the capabilities dependency and the `enter` and `postinstall` hooks. |
| `AGENTS.md`, `CLAUDE.md`      | Generated agent instructions for the supported providers.                                                                   |

The supported providers are `antigravity`, `claude-code`, and `codex`, listed in the `providers` key of `.config/capa/config.yaml`.
Add more [providers](https://capa.sh/resources/providers/) if needed. The stack requires `mise` and `hk` (`options.requiresCommands`).

When `q010_use_ai` is `false`, these files are absent. See [Enable or Toggle Optional Stacks](/copier-mr-mise/how-to/enable-optional-stacks/) for the stack overview.

## Run the setup

From the project root, run `mise run ai-setup`. The `ai-setup` task runs `capa install --yes`. `mise run prepare` is an interactive task that runs `bun install`; run `mise run ai-setup` separately for Capa setup.

Then restart your agent session so the installed skills, rules, plugins, MCP servers, and hooks are loaded.

`capa install --yes` is equivalent and is useful when you run Capa directly. Use `capa install --dry-run` to preview the executable surface without changing files. Check the result with `capa status`; it reports whether the project is installed, which providers are configured, and how many skills, plugins, servers, and hooks are active.

`mise run ai-setup` installs and configures:

- skills and plugins from the repositories listed in `.config/capa/config.yaml`;
- the rules and instruction sources listed there;
- the MCP servers and the agent hooks;
- `.agents/skills/`, `.claude/`, `.codex/`, `.config/capa/capabilities.lock`, and `.mcp.json`, the outputs declared by `.config/mise/conf.d/ai.toml`.

## Keep generated agent files up to date

Do not edit the generated directories (`.agents/skills/`, `.claude/`, `.codex/`, `.mcp.json`). Capa regenerates them, and `.agents/rules/` is pruned on the next run.

The stack keeps generated files current with three mechanisms:

1. **`enter` hook** — `capa start` starts the Capa server when you enter the project directory. The server is the MCP gateway the agent connects to.
2. **`postinstall` hook** — runs the `ai-setup` task after a dependency install, so generated files match the declared sources.
3. **Capabilities dependency** — `[deps.capabilities]` in `.config/mise/conf.d/ai.toml` sets `auto = true` with `sources = [".config/capa/", ".config/capa/config.yaml"]` and outputs. Mise runs the dependency before `mise run` and `mise exec` when it is stale, so editing a rule or instruction regenerates the agent files the next time you run a task or a command.

To force a refresh, run `mise run ai-setup`.

### Edit the sources

Instruction sources:

- `.config/capa/instructions/project.md` is the base instruction set.
- `.config/capa/instructions/template.md` is the additional template-context instruction (`agents.additional`).
- `.config/capa/instructions/ui-design.md` is added only with `q010_use_taste_skill=true`.

Rule sources:

- `.config/capa/rules/*.md` are the local rule policies.

Edit a source, then run `mise run ai-setup`. Capa rewrites the generated agent files from the same source, so one edit reaches the agents instead of being duplicated by hand.

The base instruction set names the policies to read before a task:

- `.config/capa/rules/commits.md` for branches, commits, and pull requests.
- `.config/capa/rules/ai-attribution.md` for attribution in commits, reviews, and published text.
- `.config/capa/rules/ai-logs.md` for AI-assisted work logs.
- `.config/capa/rules/ai-reviews.md` for reviews written on behalf of a human.
- `.config/capa/rules/tooling.md` for mise, hk, checks, and CSpell.

## What the stack installs

### Agents

`config.yaml` declares one base agent (`./instructions/project.md`) and optional additional agents (`template-context`, and `ui-design` with `q010_use_taste_skill`). The `AGENTS.md` generated for a project carries the full instruction set; `CLAUDE.md` is a short pointer that makes `AGENTS.md` the source of truth.

### Rules

| Rule                  | Source                                                                        | Summary                                                                                                |
| --------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `karpathy-guidelines` | `multica-ai/andrej-karpathy-skills` (`.cursor/rules/karpathy-guidelines.mdc`) | Andrej Karpathy's guidelines.                                                                          |
| `engineering`         | `./rules/engineering.md`                                                      | Engineering workflow and change discipline.                                                            |
| `commits`             | `./rules/commits.md`                                                          | Branch naming and atomic Conventional Commits. Applied always.                                         |
| `ai-artifacts`        | `./rules/ai-artifacts.md`                                                     | Where to save AI-generated artifacts. Applied always.                                                  |
| `config-directory`    | `./rules/config-directory.md`                                                 | Prefer project-level `.config/` for app configuration. Applied always.                                 |
| `rust-cli-release`    | `./rules/rust-cli-release.md`                                                 | Rust CLI Release bump, tag, and PR flow. Included when `q007_build_cli` and `q005_use_rust`.           |
| `versioned-docs`      | `./rules/versioned-docs.md`                                                   | Keep Starlight Docs versions aligned with signed `v*` tags. Included when Starlight and `q010_use_ai`. |
| `ai-attribution`      | `./rules/ai-attribution.md`                                                   | Attribution requirements for commits, reviews, and published text.                                     |
| `ai-logs`             | `./rules/ai-logs.md`                                                          | AI-assisted work logs.                                                                                 |
| `ai-reviews`          | `./rules/ai-reviews.md`                                                       | AI-assisted reviews.                                                                                   |
| `tooling`             | `./rules/tooling.md`                                                          | mise, hk, checks, CSpell, and formatting.                                                              |

Only `karpathy-guidelines`, `engineering`, `commits`, `ai-artifacts`, and `config-directory` are listed under the `rules` key of `.config/capa/config.yaml` by default;
`commits`, `ai-artifacts`, and `config-directory` are marked `alwaysApply: true`.
With `q007_build_cli` and `q005_use_rust`, `rust-cli-release` is listed as well.
With `q001_use_docs`, Starlight, and `q010_use_ai`, `versioned-docs` is listed as well.
The other four policies are not installed as rules: `.config/capa/instructions/project.md` names them for the agent to read before the action they cover.

### MCP servers

| Server | Command | Arguments | Purpose                                                                                                                             |
| ------ | ------- | --------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `hk`   | `hk`    | `mcp`     | Runs the project's `hk` configuration as an MCP server, giving agents a narrow, inspectable way to run project checks and fixes.    |
| `mise` | `mise`  | `mcp`     | With `MISE_EXPERIMENTAL=1`; lets an assistant inspect a project's tools, tasks, environment, and configuration, and run mise tasks. |

`options.toolExposure` is `search`, so the agent sees a searchable tool surface and calls tools on demand instead of receiving every tool up front.

### Plugins

All entries below are part of the `q010_use_ai=true` stack.

| Plugin                  | ID                      | Source                                                               | Included when             |
| ----------------------- | ----------------------- | -------------------------------------------------------------------- | ------------------------- |
| `copier-mr-mise`        | `copier-mr-mise`        | `MRDGH2821/copier-mr-mise::plugins/copier-mr-mise`                   | Always                    |
| `mattpocock-skills`     | `mattpocock-skills`     | `mattpocock/skills`                                                  | Always                    |
| `ponytail`              | `ponytail`              | `DietrichGebert/ponytail`                                            | Always                    |
| `caveman`               | `caveman`               | `JuliusBrussee/caveman`                                              | Always                    |
| `paad`                  | `paad`                  | `ovid/paad::plugins/paad`                                            | Always                    |
| `megalinter`            | `megalinter`            | `oxsecurity/megalinter`                                              | Always                    |
| `taste-skill`           | `taste-skill`           | `Leonxlnx/taste-skill`                                               | `q010_use_taste_skill`    |
| `glab`                  | `glab`                  | `gitlab-org/ai/skills::.claude-plugin/plugins/glab`                  | `CI provider` is `gitlab` |
| `gitlab-pipeline-watch` | `gitlab-pipeline-watch` | `gitlab-org/ai/skills::.claude-plugin/plugins/gitlab-pipeline-watch` | `CI provider` is `gitlab` |

### Skills

| Skill                       | ID                          | Source                                                                        | Included when             |
| --------------------------- | --------------------------- | ----------------------------------------------------------------------------- | ------------------------- |
| `capabilities-manager`      | `capabilities-manager`      | `infragate/capa@capabilities-manager`                                         | Always                    |
| `bootstrap`                 | `bootstrap`                 | `infragate/capa@bootstrap`                                                    | Always                    |
| `git-commit`                | `git-commit`                | `github/awesome-copilot@git-commit`                                           | Always                    |
| `atomic-commits`            | `atomic-commits`            | `nullswan/atomic-commits@atomic-commits`                                      | Always                    |
| `gh`                        | `gh`                        | `cli/cli@gh`                                                                  | `CI provider` is `github` |
| `technical-writing-pro-max` | `technical-writing-pro-max` | `meharshit/technical-writing-pro-max-skill::skills/technical-writing-pro-max` | `q001_use_docs`           |
| `accuracy-verifier`         | `accuracy-verifier`         | `meharshit/technical-writing-pro-max-skill::skills/accuracy-verifier`         | `q001_use_docs`           |
| `cli-for-agents`            | `cli-for-agents`            | `pproenca/dot-skills::skills/.experimental/cli-for-agents`                    | `q007_build_cli`          |
| `unix-cli`                  | `unix-cli`                  | `pproenca/dot-skills::skills/.experimental/unix-cli`                          | `q007_build_cli`          |
| `cli-developer`             | `cli-developer`             | `jeffallan/claude-skills@cli-developer`                                       | `q007_build_cli`          |
| `rust-engineer`             | `rust-engineer`             | `jeffallan/claude-skills@rust-engineer`                                       | `q005_use_rust`           |
| `python-pro`                | `python-pro`                | `jeffallan/claude-skills@python-pro`                                          | `q005_use_python`         |

The `CI provider` values Copier accepts are `github`, `gitlab`, and `forgejo`.
On Forgejo, no `gh`, `glab`, or `gitlab-pipeline-watch` skill or plugin is added, so the stack keeps its always-included set (plus the enabled optional-stack skills: `cli-for-agents`, `unix-cli`, and `cli-developer` for `q007_build_cli`, `rust-engineer` for `q005_use_rust`, and `python-pro` for `q005_use_python`).
With `q010_use_ai=true` and `q001_use_docs=true`, the `Docs stack` adds `technical-writing-pro-max` and `accuracy-verifier` regardless of the `CI provider`.
Generated projects install the `technical-writing-pro-max` router skill and `accuracy-verifier` by default; add other sister skills on demand with `capabilities-manager`. (This template repository's own `.config/capa/config.yaml` also installs 22 TWPM sister skills.)

## Use the optional taste skill

With `q010_use_ai=true` and `q010_use_taste_skill=true`, the stack adds:

- the `taste-skill` plugin;
- the `ui-design` instruction, which tells agents to read and follow `DESIGN.md` and to suggest creating it when it is missing;
- `.config/mise/conf.d/ui-design.toml`, which pins `npm:@google/design.md`;
- a `design.md` step in the `hk` `markdown` group that runs `designmd lint` on `DESIGN.md` and `**/DESIGN.md`.

Without `q010_use_taste_skill`, none of those additions are installed.

## Troubleshooting

- **The agent does not see a skill or rule:** restart the agent session, then run `mise run ai-setup` and check `capa status`.
- **`capa` is not found:** run `mise install` and trust the project configuration. The version is pinned in `.config/mise/conf.d/ai.toml`.
- **No `gh` or GitLab plugin appears:** check the `CI provider` you selected. `gh` is added for GitHub and `glab` plus `gitlab-pipeline-watch` only for GitLab.
- **No `technical-writing-pro-max` appears:** `q001_use_docs` must be `true`. The AI stack and the Docs stack are separate options.
- **A rule does not take effect:** confirm you edited `.config/capa/rules/` and not `.claude/rules/`, then run `mise run ai-setup`.

## External documentation

- [Capa](https://capa.sh) and the [Capa documentation](https://capa.sh/getting-started/introduction/) for the capabilities file, the CLI, and the provider matrix.
- [mise MCP](https://mise.jdx.dev/mcp.html) for the `mise` MCP server.
- [mise project dependencies](https://mise.jdx.dev/dev-tools/deps.html) for `auto`, `sources`, and `outputs`.
- [hk MCP](https://hk.jdx.dev/agents.html#mcp) for the `hk` MCP server.
