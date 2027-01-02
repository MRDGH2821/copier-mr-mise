# AGENTS Instructions

This file provides guidance for AI coding assistants working with this project.

## Check task dependencies

Identify the skills, mise tools, and MCP tools this task needs. Check only those
dependencies. Missing unrelated tools must not block the task.

### Check Capa MCP

This project uses `toolExposure: search`. Capa exposes `search` and `call_tool`;
upstream tools are discovered on demand and may not appear by their own names.

1. Call Capa `search` with the task, server, or tool name.
2. If search returns a matching tool, Capa MCP is reachable and the tool is
   registered. Use `call_tool` to run the task's operation.
3. If search responds but finds no match, Capa MCP is reachable, but the tool
   was not found. Search by its configured name or description before reporting
   it unavailable.
4. If `search` is missing or fails before returning results, report that Capa
   MCP is unavailable in this agent session. This does not prove the Capa
   service is stopped.
5. If `call_tool` fails, report the tool and exact error. Do not claim the
   server is down unless the error confirms that.

Do not probe the local Capa URL with shell `curl`; the shell may not share the
agent's network. Continue work that does not need the unavailable capability.
Recommend `mise trust`, `mise install`, or `mise run prepare` only when setup is
the confirmed cause of a required dependency being unavailable.

<!-- capa:start:rule:karpathy-guidelines -->
---
description: Behavioral guidelines to reduce common LLM coding mistakes. Use when writing, reviewing, or refactoring code to avoid overcomplication, make surgical changes, surface assumptions, and define verifiable success criteria.
alwaysApply: true
---

# Karpathy behavioral guidelines

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.
<!-- capa:end:rule:karpathy-guidelines -->

<!-- capa:start:rule:engineering -->
## Engineering Guidelines

- Reuse existing functionality.
- Inspect the working tree and preserve changes made by the user or other agents.
- Run the relevant checks and review the final diff.
- Report what changed, which checks ran, and any failures or checks you could not run.
<!-- capa:end:rule:engineering -->

<!-- capa:start:rule:commits -->
## Commit policy

### Branch naming strategy

Before creating a branch, follow the branch naming strategy in the project-root
`CONTRIBUTING.md` (`#branch-naming-strategy`).

Before committing, treat the repository's default branch, `main`, `master`,
`dev`, `develop`, `release`, and branches under `release/` as shared branches.
If the current branch is shared, create a new branch using the naming strategy
and commit there, preserving existing working-tree changes.

Before creating a pull or merge request, check whether the branch has an open
request and whether its name follows the branch-naming strategy.

- If an open request already exists, leave the branch name unchanged and notify
  the user if it does not comply.
- Use the existing working branch for the request. Do not query remote branch
  protection solely to check compliance with the naming strategy.
- For a non-compliant branch without an open request, propose a
  compliant name and wait for approval. If declined, stop unless the user
  explicitly authorizes an exception.
- For a pushed branch, explain that a native remote rename removes the old
  remote name and ask for approval before using it. After approval, use a native
  rename when available and update the local branch and upstream.
- If native remote rename is unavailable, propose pushing the new name while
  retaining the old remote branch. Obtain separate approval before deleting the
  old remote branch.
- If a push is rejected because the branch is protected, create a new working
  branch and push it instead.

### Commit Messages

Every commit MUST be atomic (one logical change), and every commit message MUST use Conventional Commits format: `<type>(<scope>): <description>`.
Consult `cog.toml` for valid scopes and release hooks; it is the source of truth.

Version bumps use cocogitto (`cog bump`). Inspect the configured hooks before
running a release command.
<!-- capa:end:rule:commits -->

<!-- capa:start:rule:ai-artifacts -->
## AI-generated artifact locations

- For agent-plugin artifacts, use the plugin's dedicated subdirectory under `docs/` when it has one; keep its contents there (for example, `docs/superpowers/`).
- If the plugin instead stores artifacts in a repository-root directory, move/use `.agents/<plugin-id>/` (for example, move `paad/` to `.agents/paad/`).
- For other AI-generated artifacts, use `.agents/<artifact-type>/`, such as `.agents/logs/` for AI work logs or `.agents/research/` for research.
<!-- capa:end:rule:ai-artifacts -->

<!-- capa:start:__base__ -->
## Agent instruction sources

Edit this file for shared guidance. Use other files in
`.config/capa/instructions/` for project-specific context and
`.config/capa/rules/` for shared policies.

After editing these sources, run `mise run ai-setup` when `.config/capa/config.yaml`
exists. Otherwise, keep corresponding `AGENTS.md` sections in sync. Keep
editable sources outside `.agents/rules/`; Capa prunes that generated directory.

### Conditional guidance

Read the relevant rule before acting:

- Branching, committing, or creating a pull request: `.config/capa/rules/commits.md`.
- Committing or publishing or editing reviews, pull requests, issues, or comments: `.config/capa/rules/ai-attribution.md`.
- Recording AI-assisted work: `.config/capa/rules/ai-logs.md`.
- Reviewing on behalf of a human: `.config/capa/rules/ai-reviews.md`.
- Using mise or hk, or running project checks: `.config/capa/rules/tooling.md`.
- Adding app or library config resolution: `.config/capa/rules/config-directory.md`.

### Dependencies

Prefer lightweight, cross-platform dependencies. Use the project's package
manager, update relevant configuration and lockfiles, and document installation.

### Documentation

Update documentation when setup or behavior changes.
<!-- capa:end:__base__ -->

<!-- capa:start:repository-context -->
## Copier Template Repository context

### Project Context

- **Project**: `copier-mr-mise` — Copier 9+ template for MRDGH2821 projects
- **Purpose**: Scaffold new repos with mise tools, hk git hooks, MegaLinter, cspell, and optional AGENTS.md / capa skills
- **Usage**: `copier copy gh:MRDGH2821/copier-mr-mise "/path/to/folder"` then later `copier update`

This repository is the **template**, not a generated project. Generated files live under `template/` (`_subdirectory: template` in `copier.yml`).

When shared instructions refer to `.config/capa/rules/`, read the corresponding files under `template/.config/capa/rules/` in this repository.
Generated projects use the paths as written.

### Template repository layout

| Path                                | Purpose                                       |
| ----------------------------------- | --------------------------------------------- |
| `copier.yml`                        | Copier questions, exclusions, post-copy tasks |
| `template/`                         | Files copied into generated projects          |
| `.github/workflows/mega-linter.yml` | MegaLinter CI configuration                   |

### Copier maintenance

Many tooling files exist at the **root** (this repo) **and** under `template/` (generated projects). When you change a shared config, update both copies.
Keep shared policies in `template/.config/capa/rules/`; the root Capa configuration uses them directly. Keep Copier maintenance instructions in `.config/capa/instructions/repository.md`.

**Jinja templates** (do not break Copier syntax):

- `template/.anodizer.yaml.jinja`
- `template/.config/capa/config.yaml.jinja`
- `template/.config/hk.pkl.jinja`
- `template/.config/mise/conf.d/rust.toml.jinja`
- `template/.forgejo/workflows/rust-cli-release.yml.jinja`
- `template/.github/workflows/rust-cli-release.yml.jinja`
- `template/.gitlab/workflows/rust-cli-release.yml.jinja`
- `template/.v8rignore.jinja`
- `template/CONTRIBUTING.md.jinja`
- `template/Cargo.toml.jinja`
- `template/README.md.jinja`
- `template/astro.config.mjs.jinja`
- `template/cog.toml.jinja`
- `template/docs/content.config.ts.jinja`
- `template/docs/content/docs/how-to/keep-starlight-docs-versions.md.jinja`
- `template/docs/content/docs/index.mdx.jinja`
- `template/docs/src/index.md.jinja`
- `template/package.json.jinja`
- `template/pyproject.toml.jinja`
- `template/tests/docs.test.ts.jinja`
- `template/tsconfig.json.jinja`
- `template/zensical.toml.jinja`
- `template/{{_copier_conf.answers_file}}.jinja`

**Copier answers** (`copier.yml`): `q000_project_name`, `q000_ci` (`github`,
`gitlab`, or `forgejo`), `q001_use_docs`, `q002_docs_engine` (`starlight` default
or `zensical`, available only when `q001_use_docs` is enabled), `q004_use_typst`,
`q005_use_python`, `q005_use_rust`, `q007_build_cli` (available only when
`q005_use_rust` is enabled), `q010_use_ai`, `q010_use_orca`, and
`q010_use_taste_skill` (available only when `q010_use_ai` is enabled).
`q000_project_slug` is derived automatically (`ask: false`).
Post-copy checks mise; `lic` runs on copy; Capa installs managed agent files and
skills from `.config/capa/config.yaml`.

**Template syntax errors:**

- Ensure Jinja / Copier syntax is valid before committing
- Check for missing closing tags or brackets
- Test with `copier copy` into a throwaway directory when changing `copier.yml` or `template/`

#### Before changing the template

1. Consider impact on users who will generate projects from this template
2. If the file also exists under `template/`, update both (including `template/.config/capa/` when changing these instructions)

#### Dependency configuration

- Update relevant configuration files in **root and** `template/`

#### Template validation

- Test template rendering with Copier when template files change
<!-- capa:end:repository-context -->

<!-- capa:start:agent-skills -->
## Agent skills

### Issue tracker

GitHub Issues is the issue tracker. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

Use a single-context glossary and ADR layout. See `docs/agents/domain.md`.
<!-- capa:end:agent-skills -->

<!-- capa:start:rule:config-directory -->
## Configuration directory

If this project is a tool, CLI, or library that reads its own configuration,
support resolving it from a project-level `.config/` directory
(e.g. `.config/<project-slug>.toml`) alongside any other locations you accept.
It keeps consumers' repo roots tidy and follows an emerging cross-ecosystem
convention:

- <https://github.com/numtide/prj-spec> — project directory specification
- <https://dot-config.github.io/> — the `.config/` directory convention
- <https://github.com/pi0/config-dir> — reference implementation for resolving it

Verify fit against maintained source and configuration before following it.
<!-- capa:end:rule:config-directory -->

<!-- capa:start:rule:versioned-docs -->
## Versioned Starlight Docs

When this project uses the Starlight Docs engine and `starlight-versions`:

- Keep one Docs version for every signed `v*` tag, including pre-releases.
- Use the tag without the `v` prefix as the plugin slug, and the signed tag as the label. Example: slug `0.1.0`, label `v0.1.0`.
- Keep the live Docs site label on the last signed `v*` tag until release preparation learns the upcoming tag.
- A Docs version must keep describing the codebase at its own tag. Change it only to restore what that tag's codebase did.
- The Next-release Docs source must match the release-branch codebase that the upcoming signed tag will point at.
- Before `prepare-release` bumps manifests, freeze the upcoming Docs version on the release branch: set the live label to the upcoming tag, add the slug, run `docs:build`, restore a final newline on copied Markdown if the plugin stripped it, and commit the copied Docs version.
- After the bump, update the Next-release Docs source on the same release branch so later work describes the next release.
- After a signed pre-release `v*` tag, ask which next signed tag the Next-release Docs source must describe.
- `prepare-release` checks Docs source commits and requires Starlight Docs version files. If files are missing, commit the frozen version and re-run the skill on the same release branch. It does not copy Docs source or run `accuracy-verifier`.
- Use `accuracy-verifier` when you need to check Docs claims against the matching codebase.
<!-- capa:end:rule:versioned-docs -->
