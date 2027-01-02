---
description: Run hk checks and fixes locally, understand MegaLinter in CI, and recover from common hook failures.
title: Work with hk Hooks and MegaLinter
---

A generated project runs [hk](https://hk.jdx.dev/) as Git hooks and `mise` tasks, and [MegaLinter](https://megalinter.io/) in CI. This page describes the everyday loop — run the checks, apply the fixes, and recover from the failures you are most likely to hit — without bypassing a check.

Paths are the ones in a generated project (`.config/hk.pkl`, `.config/cspell.yaml`, and so on). The template definition keeps the corresponding files under `template/` (some as Jinja templates); if you are changing the template itself, see [Test and Sync Template Changes](/copier-mr-mise/how-to/maintain-template/).

## The check loop

Run `mise install` after generating or updating a project. Its `postinstall` hook runs `hk install --mise`, which registers the Git hooks. `mise run check` is the closest local equivalent of CI:

| Command                               | What it does                                                          |
| ------------------------------------- | --------------------------------------------------------------------- |
| `mise run check`                      | Runs `hk check --all --quiet`, then `cog check`.                      |
| `hk check`                            | Checks tracked changes in the working tree (staged and unstaged).     |
| `hk check --all`                      | Checks all tracked files plus eligible untracked files.               |
| `hk check path/to/file`               | Checks only the named files.                                          |
| `hk check --step rumdl`               | Runs one step; repeat `--step` to run several.                        |
| `hk check --plan`                     | Prints the steps and files that would run, without changing anything. |
| `hk check --why`                      | Shows why each step was included or excluded.                         |
| `mise run fmt` (or `mise run format`) | Runs `hk fix --all --quiet`.                                          |
| `hk fix`                              | Applies fixes to the files hk selected.                               |
| `hk fix --all`                        | Applies fixes to all tracked and eligible untracked files.            |
| `hk fix --stage`                      | Stages the fixed files.                                               |
| `hk fix --no-stage`                   | Keeps fixed files unstaged.                                           |

- By default hk works on tracked changes; an untracked file is not checked until you stage it or pass `--all`.
- `mise run check` and `mise run fmt` pass `--quiet`, so successful runs print nothing; failed-step diagnostics are still shown. Running `hk` directly keeps the interactive progress output.
- `hk check` never modifies files. `hk fix` writes to the working tree; a manual run does not stage the result, so review the diff and commit it. Use `--stage` to stage the fixes, or `--no-stage` to keep them out of the index.
- `--plan` and `--why` are read-only. When a hook fails, start there to see which step and files are involved before changing anything.
- Step names are the keys in `.config/hk.pkl` (`rumdl`, `cspell`, `typos`, `ls-lint`, `check-placeholders`, and so on). `--step` accepts one or more names.
- The Git hooks run at different times: `pre-commit` and `pre-push` run `no-commit-to-branch`, and `commit-msg` validates the message. `mise run check` runs the check hook over files; it does not validate the message of a commit you have not created yet. `cog check` validates the commits already in history.

In the template repository itself, `mise run check` also regenerates and tests the `hk` plugin (`mise run pkl:gen` and `mise run pkl:test`). That extra work applies when contributing to the template, not in a generated project.

## Fix spelling failures

### cspell

The spell checker for code and text is configured in `.config/cspell.yaml`. It sets `language = "en,en-GB"`, allows compound words, reads `.gitignore`, and ignores paths such as `node_modules`, lockfiles, `.mise`, `megalinter-reports`, and `report`.

When cspell finds an unknown word, the error names the file, line, column, and word:

```text
path/to/file.md:12:5 - Unknown word (acme)
```

Add legitimate project terms to the `words` list in `.config/cspell.yaml`. Keep `words` and `ignorePaths` sorted with `ryl`'s `sequence-ordering` rule (case- and accent-normalized via `locale = "en_US.UTF-8"` in `.config/ryl.toml`):

```sh
hk fix --step ryl .config/cspell.yaml
```

For JSON, JSONC, and TOML cspell configs, the fix-only `cspell-sort` step runs `yq` with `.words |= sort_by(downcase)` (and the same for `ignorePaths`).

To rebuild and sort the entire `words` list from scratch, run the `cspell:refresh` mise task:

```sh
mise run cspell:refresh
```

It lints the repository with `cspell` using a temporary copy of the config with `words` cleared, sorts entries case- and accent-insensitively, and writes unquoted YAML block sequence style to match `ryl`. Pass `--filenames` to also check non-gitignored file paths from `git ls-files`, or pass a path argument to target a different cspell config file.

`key-sort` sorts the keys of JSON objects, and `toml-sort` sorts TOML tables and keys. The `cspell` step runs `cspell lint --no-progress --no-summary --no-must-find-files --file {{files}}`; a separate `cspell` step in the `commit-msg` hook checks the message with the same tool, so a typo in a commit message is caught there.

If a whole path should be skipped, add it to `ignorePaths` rather than allowing individual words.

### typos

[`typos`](https://github.com/crate-ci/typos) checks source code and is configured in `.typos.toml`. That file excludes lockfiles, `.mise`, `.config/cspell.json`, `.config/cspell.yaml` (when present), and similar generated paths, and adds a `[type.changelog]` rule that ignores the commit-hash links in generated `CHANGELOG.md` files.

typos reports the file and the misspelling it suggests; `hk fix --step typos` (or `mise run fmt`) applies the corrections with `typos --force-exclude --write-changes`, replacing a common misspelling with the correct spelling in the files it scans.

For a term that should not be flagged, configure it in `.typos.toml` or exclude the relevant path, following the [typos configuration documentation](https://github.com/crate-ci/typos/blob/main/docs/reference.md). Do not add a broad exclude to silence a single typo.

## Resolve common hook failures

Work through the failing step named by hk. `hk check --plan` and `hk check --why` show it before you change files.

### `check-placeholders`: leftover markers

The `check-placeholders` step fails when a checked file contains one of these exact markers:

- `<placeholder>`
- `CHANGEME`
- `FILL_ME_IN`
- `NOCOMMIT`

The markers are matched literally, so a lowercase `changeme` is not reported. The step skips `.config/cspell.json`, `.config/cspell.yaml` (when present), `.config/hk.pkl`, `src/hk-hooks/**`, and `template/**` (the last two only exist in the template repository).
Generated Starlight Docs projects also exclude `docs/content/docs/[0-9]*/**` so frozen Docs versions can keep historical placeholder examples.

Replace the marker with the real value. If the marker is legitimate content — for example, a documentation page that shows the placeholder a user must replace — add that file to the step's `exclude` list in `.config/hk.pkl`. Be aware that `.config/hk.pkl` is generated from the template, so a later `copier update` may overwrite a local edit.

A freshly generated project can also contain `__FILL_ME_IN__` in `cog.toml` and `.config/cliff.toml`. Those are placeholders to fill in, not markers to exempt; replace them before committing (the [Your First Project](/copier-mr-mise/tutorials/first-project/) tutorial walks through this).

Run just this step while working on the failure:

```sh
hk check --step check-placeholders
```

### `no-commit-to-branch`: commits to a protected branch

The hook protects `main` and `master` by default (the builtin's default; the template does not override it) and runs in both `pre-commit` and `pre-push`. Attempting to commit or push to a protected branch fails with a message such as:

```text
Error: Cannot commit directly to protected branch 'main'
```

Move the work to a feature branch:

```sh
git switch -c feat/short-description
# commit and push here, then open a pull request
```

If you already committed on `main`, create a feature branch at that commit (`git switch -c feat/short-description`) and move `main` back to its upstream state before pushing anything. Do not force-push a shared branch to escape the hook.

To protect different branches, override the step's check command in `.config/hk.pkl` to run `hk util no-commit-to-branch --branch <name>`. Prefer a branch convention; changing the protected list affects every contributor.

### Commit message validation

The `commit-msg` hook runs four steps:

1. `check-conventional-commit` — runs `hk util check-conventional-commit` and accepts these types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style`, `test`. The title must be `<type>(<scope>): <description>`; the scope is optional.
2. `cocogitto-commit-msg` — runs `cog --quiet verify --file <message>` and enforces the `scopes` list in `cog.toml`: `cocogitto`, `copier`, `cspell`, `github`, `hk`, `jscpd`, `megalinter`, `mise`, `pre-commit`, `prettier`, `treefmt`, `version`, `vscode`, `zed` (this template repository's root `cog.toml` also allows `main`).
3. `cspell` — checks the message for unknown words.
4. `typos` — checks the message for misspellings.

Unscoped commits are allowed. These pass:

```text
docs(hk): document hook workflow
fix(mise): pin the hk version
chore: update dependencies
```

These fail:

```text
docs(documentation): document hook workflow
# Error: Commit scope `documentation` not allowed

document: bad type
# Error: Invalid commit type: 'document'
```

To repair the message you are creating, amend it (the hook runs again):

```sh
git commit --amend -m "docs(hk): document hook workflow"
```

For an older commit, rebase and reword it, or use `cog commit` to create a compliant commit. `cog check`, which `mise run check` runs, validates the commit history. `hk util check-conventional-commit` skips `fixup!`, `squash!`, and `amend!` titles and the titles git generates for merges; the `cocogitto-commit-msg` step then runs `cog verify` on the message.

### Markdown lint and line length (rumdl)

Markdown is linted and formatted by [rumdl](https://rumdl.dev/) using `.config/rumdl.toml`:

| Rule                        | Setting                                          |
| --------------------------- | ------------------------------------------------ |
| MD013 (line length)         | 400 characters                                   |
| MD007 (list indentation)    | 2 spaces, `fixed`                                |
| MD024 (duplicate headings)  | siblings only                                    |
| MD026 (heading punctuation) | `.,;:!。，；:` are not allowed at the end        |
| MD047 (final newline)       | enabled                                          |
| MD004, MD029, MD033, MD036  | disabled                                         |
| Exclusions                  | `**/.agents/skills/**`, `AGENTS.md`, `CLAUDE.md` |

The 400-character limit is deliberate: it lets prose lines stay long without being wrapped at 80. A 300-character line passes; a 500-character line fails with `[MD013] Line length 500 exceeds 400 characters`. Wrap or restructure the sentence, or change the MD013 setting in `.config/rumdl.toml` if the whole project genuinely needs a different limit.

Markdown files should start with the heading level expected by MD041 (level 1 by default; `.config/capa/rules/.rumdl.toml` and `.config/capa/instructions/.rumdl.toml` override it to level 2), or define a `title` in YAML frontmatter (as Starlight Docs pages do), and rumdl flags a file that does not. Apply the automatic fixes with:

```sh
hk fix --step rumdl
# or: mise run fmt
```

`hk check --step rumdl` reports what would change, and the step's diff output shows the proposed edits. The step also runs `rumdl fmt --check`, so formatting and linting are both covered.

### File naming (ls-lint)

[ls-lint](https://ls-lint.org/) enforces filename conventions from `.ls-lint.yml`:

| Extension                                     | Convention                             |
| --------------------------------------------- | -------------------------------------- |
| `.cjs`, `.js`, `.mjs`, `.ts`, `.d.ts`, `.nix` | kebab-case                             |
| `.py`, `.rs`                                  | snake_case                             |
| `.java`                                       | PascalCase (must match the class name) |

kebab-case means lowercase words joined by hyphens; underscores do not satisfy it, so `bad_name.ts` fails while `bad-name.ts` passes. The config ignores dependency and build paths such as `node_modules`, `.venv`, `venv`, `build`, `dist`, `target`, `result`, and `.worktrees`.

ls-lint checks the whole tree and takes no file arguments, so `hk check --step ls-lint` reports every naming violation in the project, not just the files you changed. There is no fix step: rename the file and update imports, references, and tests. To change a rule or add an ignored path, edit the `ls` or `ignore` section of `.ls-lint.yml`.

## MegaLinter in CI

### Where the configuration lives

MegaLinter settings live in `.config/mega-linter.yml`; the CI workflow for the `github` CI provider is `.github/workflows/mega-linter.yml`. MegaLinter runs in CI only — the template does not add a local MegaLinter task, so use `mise run check` for fast local feedback and read the CI report when a pull request fails.

The workflow runs on pull requests to `main` and `master` and on pushes. It sets `VALIDATE_ALL_CODEBASE: true`, so it validates the whole repository rather than only the changed files.

### Which linters are disabled, and why

The `DISABLE_LINTERS` list in `.config/mega-linter.yml` contains exactly these six linters (there is no separate `DISABLE` list):

```text
JAVASCRIPT_STANDARD
MARKDOWN_MARKDOWNLINT
MARKDOWN_MARKDOWN_TABLE_FORMATTER
PYTHON_BLACK
REPOSITORY_DEVSKIM
TYPESCRIPT_STANDARD
```

Each is disabled because the template already runs a replacement through hk or its pre-commands:

| Disabled linter                              | What runs instead                                                                      |
| -------------------------------------------- | -------------------------------------------------------------------------------------- |
| `JAVASCRIPT_STANDARD`, `TYPESCRIPT_STANDARD` | Prettier (`JAVASCRIPT_DEFAULT_STYLE` and `TYPESCRIPT_DEFAULT_STYLE` are `prettier`)    |
| `MARKDOWN_MARKDOWNLINT`                      | rumdl (`MARKDOWN_DEFAULT_STYLE` is `rumdl`) and the `sort-markdown-tables` hook        |
| `MARKDOWN_MARKDOWN_TABLE_FORMATTER`          | the `sort-markdown-tables` hook (`smt`, which sorts tables marked with `<!-- smt -->`) |
| `PYTHON_BLACK`                               | ruff (`PYTHON_DEFAULT_STYLE` is `ruff`)                                                |
| `REPOSITORY_DEVSKIM`                         | the `secrets` group: `betterleaks` and `detect-private-key`                            |

Do not add a linter to this list unless you have replaced it with a local check; otherwise CI and `mise run check` will disagree about what "clean" means. The same file sets `MARKDOWN_DEFAULT_STYLE: rumdl`, `PYTHON_DEFAULT_STYLE: ruff`, and `TYPESCRIPT_DEFAULT_STYLE`/`JAVASCRIPT_DEFAULT_STYLE: prettier`, and points `COPYPASTE_JSCPD_CONFIG_FILE` at `.config/jscpd.json`.

### How reports and auto-fix pull requests work

The workflow sets `APPLY_FIXES: all`, `APPLY_FIXES_EVENT: pull_request`, and `APPLY_FIXES_MODE: pull_request`. On a pull request, MegaLinter applies its fixes and asks GitHub to create a pull request with them; on a push event it validates without publishing fixes, because the event is not `pull_request`.

The bot pull request:

- is created by `peter-evans/create-pull-request` with the title and commit message `chore(megalinter): apply linters automatic fixes`, the label `bot`, and signed commits;
- runs only when MegaLinter reports updated sources, the event matches `APPLY_FIXES_EVENT`, the pull request comes from this repository (not a fork), and the head commit message does not contain `skip fix`.

Reports are uploaded as the artifact **MegaLinter reports**, containing `megalinter-reports/` and `mega-linter.log`. Read the job summary or annotations and download the artifact when you need the full output. If a bot PR appears, review the diff as any other change; the commits belong to the bot, not to you.

Before linting, the configuration runs pre-commands that install Bun and run `bun ci` for JSON and YAML Prettier, and a post-command runs `bun fmt`. `FILTER_REGEX_EXCLUDE` skips lockfiles and `.mise`/`locks` paths, `IGNORE_GITIGNORED_FILES` is true, and `.mise`, `apm_modules`, and `node_modules` are additional excluded directories.

When CI fails but `mise run check` passes, compare the MegaLinter report with `.config/mega-linter.yml` and run the equivalent local tool (rumdl for Markdown, ruff for Python, Prettier for JavaScript/TypeScript). Fix the code or update the configuration deliberately in its own commit; do not disable a linter to make the check go green.

## Troubleshooting quick reference

| Symptom                                             | Step                        | What to do                                                                               |
| --------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------- |
| `Cannot commit directly to protected branch 'main'` | `no-commit-to-branch`       | Move the work to a feature branch.                                                       |
| `Commit scope '...' not allowed`                    | `cocogitto-commit-msg`      | Use a scope from `cog.toml`, or omit the scope.                                          |
| `Invalid commit type: '...'`                        | `check-conventional-commit` | Use one of the allowed types.                                                            |
| `Unknown word (...)`                                | `cspell`                    | Fix the word or add it to `.config/cspell.yaml` `words`, sorted.                         |
| typos output                                        | `typos`                     | Fix the misspelling, or configure it in `.typos.toml`.                                   |
| `[MD013] Line length ... exceeds 400`               | `rumdl`                     | Wrap or restructure the line, or adjust the MD013 setting.                               |
| `failed for '.ts' rules: kebabcase`                 | `ls-lint`                   | Rename the file with hyphens, not underscores.                                           |
| Leftover placeholder markers                        | `check-placeholders`        | Replace the marker, or exclude the file in `.config/hk.pkl` if the marker is legitimate. |
| A hook fails and you are unsure which step          | any                         | Run `hk check --plan` or `hk check --why`, then `hk check --step <name>`.                |

Never bypass a hook to make a failure disappear: avoid `git commit --no-verify` and do not use `hk --skip-step` to hide a real problem. If a check is genuinely wrong, fix the configuration or the tool in a commit that explains the change, and let the hooks run on that commit too.

## Upstream documentation

- [hk documentation](https://hk.jdx.dev/) — configuration, builtins, and the CLI reference.
- [MegaLinter configuration](https://megalinter.io/latest/config-file/) — all available variables and linters.
- [cspell documentation](https://cspell.org/) — configuration and command reference.
- [typos documentation](https://github.com/crate-ci/typos) — configuration and command reference.
- [rumdl documentation](https://rumdl.dev/) — rules and configuration.
- [ls-lint documentation](https://ls-lint.org/) — configuration and naming rules.
- [Cocogitto documentation](https://docs.cocogitto.io/) — commit conventions and `cog` commands.
