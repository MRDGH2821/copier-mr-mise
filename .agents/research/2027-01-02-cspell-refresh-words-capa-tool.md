# Research: Adding a `cspell` Word-List Refresh Command Tool to Capa

**Date:** 2027-01-02
**Target files:** `.config/capa/config.yaml`, `template/.config/capa/config.yaml.jinja`
**Scope:** Evaluate `/home/mr-fw16/.local/bin/cspell-refresh-words`, CSpell CLI behavior, Capa `command` tool schema, and interactions with this repo's `mise` + `hk` + `ryl` setup.

---

## Key Findings (TL;DR)

1. **Do not call `/home/mr-fw16/.local/bin/cspell-refresh-words` directly from `template/.config/capa/config.yaml.jinja`.**
   It is a machine-local script that will not exist in generated projects, falls back to unpinned `bunx cspell` on `mise`-managed repos, omits `--config`, swallows all `cspell` failures after wiping `.words = []`, and sorts with `yq` `sort_by(. | downcase)` (which conflicts with `ryl`'s `sequence-ordering` rule on accented words like `Diátaxis` vs `direnv`).
2. **CSpell has no built-in word-list refresh or prune flag.** Clearing/extracting via `cspell lint --words-only --dot --quiet --no-progress --no-summary --config <cfg>` (handling exit code `0` or `1` only, never blindly `|| true`) is the supported CLI path. CSpell auto-discovers `.config/cspell.yaml`, though `.config/cspell.yaml` sets `noConfigSearch: true` (disabling per-document secondary searches).
3. **Capa's `command` tool schema supports `id`, `type: command`, `group`, `description`, `def.run.cmd`, `def.run.args`, and optional `def.init.cmd`.** Under this repo's `options.toolExposure: search`, a clear `description` is critical because `search` matches on id, group, and description (`requires:` has no effect). `def.formatter` is not used on `command` tools.
4. **This repo's `mise` + `hk` + `ryl` setup already provides every required binary** (`cspell` `10.7.0`, `yq` `4.55.1`, `ryl` `0.32.0`, `hk` `2.19.0`). For YAML configs, let `hk fix --step ryl --no-stage --quiet <cfg>` (or `ryl check --fix` then `ryl format`) sort and format `.words`; `cspell_sort.pkl` intentionally skips `.yaml`/`.yml` and sorts `.json`/`.jsonc`/`.toml` only.

---

## 1. Analysis of `/home/mr-fw16/.local/bin/cspell-refresh-words`

Read in full (108 lines). Behavior and gaps:

| Stage               | Lines        | Behavior                                                                                                                                                                                                                                         | Gaps on `copier-mr-mise` / template repos                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Config discovery    | 7–32, 75–81  | Accepts explicit `$1`; otherwise searches root then `.config/` for `.cSpell.json`, `cSpell.json`, `.cspell.{json,jsonc,yaml,yml}`, `cspell.{json,jsonc,yaml,yml}`, `.cspell.config.{json,jsonc,yaml,yml}`, `cspell.config.{json,jsonc,yaml,yml}` | Does **not** include `.toml` (`cspell.config.toml` / `.cspell.config.toml`), which `src/hk-hooks/builtins/cspell_sort.pkl` (lines 18–27) supports. Prefers root over `.config/` for each basename.                                                                                                                                                                                                                                                                             |
| `cspell` resolution | 34–73, 88–89 | Order: `$CSPELL` → `node_modules/.bin/cspell` → `.pre-commit-config.{yaml,yml}` (Nix `/bin/cspell` path or pinned `bunx cspell@<ver>`) → fallback `bunx cspell`                                                                                  | **Major gap:** This repo installs `cspell` via `mise` (`.config/mise/config.toml:62`, `template/.config/mise/config.toml:37`), not `node_modules/.bin/cspell` or `.pre-commit-config.{yaml,yml}`. It falls through to unpinned `bunx cspell`, hitting the exact dictionary-drift hazard warned about in its own comment (lines 34–37).                                                                                                                                         |
| Output format       | 83–86        | `*.yaml \| *.yml` → `yq_format=(-oy)`; everything else → `yq_format=(-oj)`                                                                                                                                                                       | Cannot write back `.toml` configs as TOML.                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Clear `.words`      | 91           | `yq -i "${yq_format[@]}" --indent 2 '.words = []' "$cspell_config"`                                                                                                                                                                              | **Data-loss hazard:** Modifies the file in place with no backup/trap/restore before `cspell` runs.                                                                                                                                                                                                                                                                                                                                                                             |
| Run `cspell`        | 93–94        | `raw=$($cspell_cmd . --dot --words-only --quiet \|\| true)` (intentional word split)                                                                                                                                                             | (1) Does **not** pass `--config "$cspell_config"`, so an explicit `$1` may be ignored in favor of auto-discovery. (2) Does **not** pass `--no-progress` or `--no-summary`. (3) Blind `\|\| true` swallows fatal errors (missing binary, offline `bunx`, bad config), causing line 106 to silently wipe `.words` to `[]`.                                                                                                                                                       |
| Deduplicate & sort  | 96–104       | `printf '%s\n' "$raw" \| sed '/^$/d; s/^/- /' \| yq -o=json 'unique_by(. \| downcase) \| sort_by(. \| downcase)'`                                                                                                                                | (1) **Order conflict with `ryl`:** `sort_by(. \| downcase)` compares lowercased Unicode code points, not NFKD accent-stripped keys (see §4). (2) `sed 's/^/- /'` emits raw YAML sequence items without YAML escaping, so words containing `:`, `#`, leading quotes, etc. can parse incorrectly. (3) Case-insensitive `unique_by(. \| downcase)` matches `caseSensitive: false` (`.config/cspell.yaml:3`) but would collapse distinct entries in `caseSensitive: true` configs. |
| Write back          | 106–108      | `WORDS="$words" yq -i "${yq_format[@]}" --indent 2 '.words = env(WORDS)' "$cspell_config"`, then echoes count                                                                                                                                    | `yq -i` formatting is not guaranteed to match `.config/ryl.toml:17-22` (`quote-style = "double"`, `mapping-style = "block"`, `comment-spacing = 1`, `key-ordering = "enable"`). No `ryl` / `hk fix --step ryl` post-pass runs.                                                                                                                                                                                                                                                 |

---

## 2. CSpell CLI Behavior & Options

Sources: `cspell lint --help` (`cspell 10.7.0`), [cspell.org CLI docs](https://cspell.org/docs/CLI), [cspell.org configuration docs](https://cspell.org/docs/Configuration), [streetsidesoftware/cspell](https://github.com/streetsidesoftware/cspell).

### Relevant `cspell lint` flags

- **`--words-only`**: Prints only unrecognized words, omitting file paths, line numbers, and context.
- **`--dot`**: Includes hidden files and directories (leading `.`, such as `.config/` and `.github/`) during glob matching.
- **`--quiet`**: Suppresses non-error logs so only spelling issues or errors are printed.
- **`--no-progress`**: Disables progress messages/spinners.
- **`--no-summary`**: Suppresses the final summary line (files checked / issues found).
- **`-c, --config <file>`**: Explicitly selects the configuration file (repeatable), overriding startup auto-discovery.
- **`-u, --unique`**: Prints each unrecognized word once (useful to reduce output volume; note case-insensitive dedup still belongs in post-processing when `caseSensitive: false`).
- **Exit codes**: `0` when no spelling issues or errors are found (or with `--no-exit-code`); `1` when spelling issues are found. Other non-zero codes indicate execution/config errors and **must not** be ignored when updating `.words`.

### Built-in refresh / prune flag

- **None.** CSpell CLI has no native `--refresh`, `--prune`, or `--update` flag to remove unused words from config `words` arrays.
- Built-in inspection commands are `cspell trace <word>` and `cspell dictionaries`.
- Third-party companion tool `cspell-check-unused-words --fix` exists on npm outside core CSpell.

### Auto-discovery of `.config/cspell.yaml`

- **Yes.** Verified locally with `cspell 10.7.0` (`cspell lint --no-progress --no-summary --no-must-find-files` finds `.config/cspell.yaml` with no extra flags).
- Both `.config/cspell.yaml` and `template/.config/cspell.yaml` set `noConfigSearch: true` and `useGitignore: true`; passing `--config <cfg>` explicitly guarantees the exact config being rewritten is the one loaded.

---

## 3. Capa `command` Tool Schema

Primary local sources:

- `.agents/skills/capabilities-manager/references/capabilities-schema.md`
- `.agents/skills/capabilities-manager/references/commands.md`
- `.agents/skills/capabilities-manager/references/workflows-and-examples.md`
- `.agents/skills/capabilities-manager/SKILL.md`

| Field          | Required          | Notes                                                                                                                                                                                                                                     |
| -------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`           | Yes               | Unique tool identifier; slugified to kebab-case in `capa sh`.                                                                                                                                                                             |
| `type`         | Yes               | `command`.                                                                                                                                                                                                                                |
| `group`        | No                | Nests the command under `capa sh <group> <tool>`.                                                                                                                                                                                         |
| `description`  | No (recommended)  | Drives MCP schema, `capa sh`, and keyword search under `options.toolExposure: search` (both `.config/capa/config.yaml` and `template/.config/capa/config.yaml.jinja` use `search`).                                                       |
| `def.run.cmd`  | Yes               | Shell command string supporting `{arg}` placeholders. Do **not** use `${VAR}` for runtime shell expansion (Capa treats `${VarName}` as an install-time secret placeholder). Single-brace `{arg}` does not collide with Jinja2 delimiters. |
| `def.run.args` | Yes (may be `[]`) | List of `{ name, type, description, required, default? }`.                                                                                                                                                                                |
| `def.init.cmd` | No                | Optional one-time setup command.                                                                                                                                                                                                          |

Notes:

- `capa install` prints the executable surface (including command tools) and requires confirmation (`--yes` in `.config/mise/conf.d/ai.toml`).
- `.config/ryl.toml` enforces `key-ordering = "enable"` on `.config/capa/config.yaml`, so tool entry keys must be ordered alphabetically (`def`, `description`, `group`, `id`, `type`).

---

## 4. Interaction with `mise` + `hk` + `ryl`

Both `.config/mise/config.toml` and `template/.config/mise/config.toml` pin `cspell` `10.7.0`, `hk` `2.19.0`, `packslip:owenlamont/ryl` `0.32.0`, and `yq` `4.55.1`.

- `.config/ryl.toml` and `template/.config/ryl.toml` enforce `sequence-ordering` on `$.words` (and `$.ignorePaths`) with `locale = "en_US.UTF-8"` (NFKD accent-stripped + lowercase), which puts `Diátaxis` before `direnv`. `yq`'s `sort_by(. | downcase)` puts `direnv` before `Diátaxis` (ping-pong!).
- `src/hk-hooks/builtins/cspell_sort.pkl` intentionally skips `.yaml`/`.yml` and sorts `.json`/`.jsonc`/`.toml` only.
- Existing repo docs already prescribe `hk fix --step ryl .config/cspell.yaml`.

---

## Implications for the Minimal Capa Tool

1. Make it self-contained (do not call `~/.local/bin/cspell-refresh-words`).
2. Use the repo's `mise`-pinned `cspell`, `yq`, and `hk`/`ryl` instead of `bunx cspell`.
3. Pass `--config "$cfg" --dot --words-only --unique --quiet --no-progress --no-summary`, and accept only `cspell` exit codes `0` or `1` (restore original file on any other error).
4. Never wipe `.words` without backing up the original file and restoring it on failure.
5. Avoid raw `sed 's/^/- /'` YAML interpolation — encode words safely as JSON/YAML strings.
6. Run `hk fix --step ryl --no-stage --quiet "$cfg"` (YAML) so final formatting and `sequence-ordering` match `.config/ryl.toml` (including `Diátaxis` before `direnv`).
7. Keep both `.config/capa/config.yaml` and `template/.config/capa/config.yaml.jinja` in sync, keys alphabetically ordered, and no `${...}` inside `def.run.cmd`.
