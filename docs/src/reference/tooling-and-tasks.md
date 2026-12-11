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

## Cocogitto (`cog.toml`)

- **Tag prefix**: `v`
- **Valid scopes**: `cocogitto`, `copier`, `cspell`, `github`, `hk`, `jscpd`, `megalinter`, `mise`, `pre-commit`, `prettier`, `treefmt`, `version`, `vscode`, `zed`
- **Pre-bump hooks**: Bump `package.json`, hk template, and plugin versions; regenerate `CHANGELOG.md` with `git-cliff`; format with `hk fix CHANGELOG.md`.
- **Post-bump hooks**: Force-sign the created Git tag.
