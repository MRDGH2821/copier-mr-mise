# Tools, Tasks, and Hooks

## `mise` Tasks (Template Repository)

Defined in `.config/mise/config.toml` and `.config/mise/conf.d/`:

| Task                      | Description                                                                      |
| :------------------------ | :------------------------------------------------------------------------------- |
| `mise run check`          | Regenerates `MrHkHooks.pkl`, runs `pkl:test`, `hk check --all`, and `cog check`. |
| `mise run diff:template`  | Compares root files against `template/`.                                         |
| `mise run docs`           | Serves the Zensical Docs site locally (`zensical serve`).                        |
| `mise run format` (`fmt`) | Runs `hk fix --all`.                                                             |
| `mise run pkl:dist`       | Packages `src/hk-hooks` with `pkl project package`.                              |
| `mise run pkl:gen`        | Runs `bun run pkl:gen` to generate `MrHkHooks.pkl`.                              |
| `mise run pkl:test`       | Runs `hk test` against `src/hk-hooks`.                                           |
| `mise run prepare`        | Installs Bun dependencies (`bun install`).                                       |
| `mise run prepare-ci`     | Installs dependencies in CI mode (`bun ci`).                                     |
| `mise run sync:mise`      | Syncs mise template configuration (`bun run sync:mise`).                         |
| `mise run test`           | Runs `bun test`.                                                                 |

## `hk` Step Groups (`.config/hk.pkl`)

- **`sorting`**: `keep-sorted`, `cspell-sort`, `jscpd-sort`, `key-sort`, `toml-sort`, `gitignore-tidy`
- **`config-files`**: `pkl`, `pkl-format`, `tombi`, `tombi-format`, `ryl`, `ryl-format`
- **`typescript`**: `bun-check`, `bun-test`
- **`text-style`**: `trailing-whitespace`, `mixed-line-ending`, `editorconfig-checker`, `fix-smart-quotes`
- **`markdown`**: `rumdl`, `rumdl-format`, `ryl-markdown`, `sort-markdown-tables`
- **`repository-checks`**: `check-merge-conflict`, `check-shebang-scripts-are-executable`, `check-placeholders`, `ls-lint`
- **`secrets`**: `betterleaks`, `detect-private-key`
- **`spelling`**: `cspell`, `typos`
- **`formatting`**: `bun-fmt`

## Git Hooks

- **`pre-commit` / `pre-push`**: `no-commit-to-branch`
- **`commit-msg`**: `check-conventional-commit`, `cocogitto-commit-msg`, `cspell`, `typos`

## `mr-hk-hooks` (`src/hk-hooks/`)

`src/hk-hooks/` defines the `mr-hk-hooks` Pkl package (`PklProject`, `MrHkHooks.pkl`, and `builtins/*.pkl`), which provides custom `hk` steps shared between this repository and generated projects. Generated projects import the versioned package from GitHub releases in `.config/hk.pkl` (updated on release by `bun run bump:hk-template`).

| Step                   | Description                                                                          |
| :--------------------- | :----------------------------------------------------------------------------------- |
| `check_placeholders`   | Fails if any file contains `<placeholder>`, `CHANGEME`, `FILL_ME_IN`, or `NOCOMMIT`. |
| `cspell_sort`          | Sorts the `words` list in `.config/cspell.json`.                                     |
| `gitignore_tidy`       | Formats and tidies `.gitignore` entries.                                             |
| `jscpd_sort`           | Sorts `.config/jscpd.json`.                                                          |
| `key_sort`             | Sorts JSON object keys.                                                              |
| `sort_markdown_tables` | Formats Markdown tables (`smt`).                                                     |
| `toml_sort`            | Sorts TOML tables and keys (`toml-sort`).                                            |

## Agent Plugin (`plugins/copier-mr-mise/`)

The repository includes an agent plugin under `plugins/copier-mr-mise/` (`plugin.json` and `skills/`) providing workflow skills for `copier-mr-mise` projects:

- **`prepare-release`** — Guides release preparation checks and prerequisites.
- **`tag-message`** — Drafts annotated SemVer tag messages from commits since the previous release tag.

Its version in `plugins/copier-mr-mise/plugin.json` is kept in sync by `cog bump` via `bun run bump:plugin`.

## Cocogitto (`cog.toml`)

- **Tag prefix**: `v`
- **Valid scopes**: `cocogitto`, `copier`, `cspell`, `github`, `hk`, `jscpd`, `megalinter`, `mise`, `pre-commit`, `prettier`, `treefmt`, `version`, `vscode`, `zed`
- **Pre-bump hooks**: Bump `package.json`, hk template, and plugin versions; regenerate `CHANGELOG.md` with `git-cliff`; format with `hk fix CHANGELOG.md`.
- **Post-bump hooks**: Force-sign the created Git tag.
