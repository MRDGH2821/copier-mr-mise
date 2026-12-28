# Research: Durable Local Skill Suggestion (4-Repo Study)

Date: 2026-12-29
Related issue: [#162](https://github.com/MRDGH2821/copier-mr-mise/issues/162)

Primary-source study of four existing skill-routing repositories, focused on extracting durable, low-overhead patterns for a zero-dependency `suggest-skill` plugin skill under `plugins/copier-mr-mise/skills/suggest-skill/`.

## 1. Repositories Inspected

| Repository                                                                                | Stars | License                               | Last Push  | Architecture                                                                                                    |
| :---------------------------------------------------------------------------------------- | ----: | :------------------------------------ | :--------- | :-------------------------------------------------------------------------------------------------------------- |
| [`hussi9/skill-router`](https://github.com/hussi9/skill-router)                           |    47 | MIT                                   | 2026-11-28 | ~90 Python scripts, 9 Claude Code hooks, optional TypeSafe Jev + Gemini Flash-Lite + local embedding daemon     |
| [`pcx-wave/skill-router`](https://github.com/pcx-wave/skill-router)                       |    30 | README claims MIT (no `LICENSE` file) | 2026-07-04 | Single 9 KB `SKILL.md` + inline `python3` snippet for `~/.claude/skill-usage.json`                              |
| [`eric861129/Workflow-skill-router`](https://github.com/eric861129/Workflow-skill-router) |    18 | MIT                                   | 2026-12-28 | Plugin + bundled Node 24 / Python 3.11 MCP server (7 default / 20 total tools) + Traditional Chinese `SKILL.md` |
| [`Liber1917/skill-router`](https://github.com/Liber1917/skill-router)                     |     3 | None                                  | 2026-05-15 | Single 12 KB bilingual `SKILL.md` (with optional unused CLI mentioned in README)                                |

## 2. Key Findings from Primary Sources

### `hussi9/skill-router`

- Sources read: `README.md`, `.claude-plugin/plugin.json`, `hooks/hooks.json`, `docs/how-it-works.md`, `docs/v4-design.md`, `docs/jev.md`, `docs/no-key-routing.md`, `scripts/paths.py`, `scripts/index_match.py`, `scripts/discover_skills.py`, `scripts/ensure-plugin-deps.sh`, `scripts/iron_rule_hook.py`.
- **Strongest empirical finding (`docs/v4-design.md`, `docs/no-key-routing.md`):**
  - Static hand-written routing tables drift badly (archived skills, dead routes, 4/10 silent misses on real prompts).
  - Hard-blocking edits on process skills the model doesn't value causes workarounds (`writing-plans`: announced 6, followed 1).
  - Naive lexical/keyword matching alone misses vocabulary gaps ("sort the backlog cards into piles" vs. `product-manager`); on the repo's benchmark, keyless keyword shortlist surfaced the right skill in **2/27** hard labeled tasks and **11/74** mined prompts (fused with local bge-small semantic embeddings: **4/27** and **8/74** with the old gate).
    With paid TypeSafe Jev (`jev-1.13.0`), Jev's top-3 probability list reached **7–10/27** hard tasks and **38/74** mined prompts with **0/6** chat false alarms.
  - Field-weighted intuition from `scripts/index_match.py`: `name` (3.0) > `use_when` (2.5) > `keywords`/`project` (1.5) > `description` (1.0) > `body` (0.3), plus an **evidence gate** (generic words like `flow`, `launch`, `page` alone never qualify as evidence).
  - **Crucial separation:** rank **domain** skills (subject matter) separately from **process** skills (method, e.g., TDD, review, debugging).
  - **Never edit third-party `SKILL.md` files**; index/read metadata only.
- **Why not adopt directly in `copier-mr-mise`:**
  - `hooks/hooks.json` `SessionStart` executes `scripts/ensure-plugin-deps.sh`, which runs `bun install`/`npm install` across every `~/.claude/plugins/cache/*/*/*/package.json` in the background.
  - `plugin.json` declares 9 outbound hosts (`api.typesafe.ai`, `generativelanguage.googleapis.com`, `api.anthropic.com`, `api.moonshot.ai`, `skills.sh`, GitHub, etc.).
  - Hard-blocks `Edit`/`Write`/`Task` and `Stop` on `hard` tier via `iron_rule_hook.py`.
  - Reads only `~/.claude/skills`, `~/.claude/commands`, and `~/.claude/plugins/cache` (misses project `.agents/skills/` and other hosts).

### `pcx-wave/skill-router`

- Sources read: `README.md`, full `SKILL.md`.
- **What works best:**
  - **Suggest mode by default** (top 1–2 matches with one-line reason + ask before loading).
  - **Zero hooks, zero network calls, zero third-party deps.**
  - High confidence bar: trivial/conversational prompts get no noise; only suggest when a skill materially changes the outcome.
  - Reads only YAML frontmatter (+ first 20 lines fallback), never full bodies until chosen.
- **Weaknesses to fix:**
  - Scans only `~/.claude/skills` (misses project-level and `.agents/skills/` directories).
  - Session-memory index silently disappears after context compaction.
  - Writes `~/.claude/skill-usage.json` on invocation (unnecessary side effect for a pure suggester).
  - Missing `LICENSE` file in repo despite README claiming MIT.

### `eric861129/Workflow-skill-router`

- Sources read: `README.md`, `starter/v2/workflow-skill-router/SKILL.md`, `docs/adr/0004-explainable-classification-and-runtime-modes.md`.
- **What works best:**
  - **Explicitly classify task shape before selecting:** _task type_ (explain, create, edit, debug, review, etc.), _source_ (local repo, GitHub/GitLab/Forgejo, web), and _artifact_ (code, docs, PR, issue, tag, commit).
  - **Separate "intended" from "available":** never recommend a skill that isn't actually present and readable on disk.
  - **Explicitly respect user-named skills** (`explicit-locked`) and fail closed on ambiguity instead of silently substituting.
  - **Never recommend the router itself** as the primary skill.
- **Why not adopt directly:**
  - Built as a heavy workflow-governance & consent-state-machine MCP runtime (Node 24 + Python 3.11) driven by manually maintained JSON Profiles (`.claude/workflow-skill-router.json`) rather than live `SKILL.md` discovery; `SKILL.md` is Traditional Chinese only.

### `Liber1917/skill-router`

- Sources read: `README.md`, full `SKILL.md`.
- **What works best:**
  - Broad, deterministic **multi-agent scan priority order**: project-level wins over user-level across `.agents/skills`, `.claude/skills`, `.codex/skills`, `.cursor/skills`, `.gemini/skills`, `.opencode/skills`, etc.
  - Grep-able output prefix concept (`[skill-router]` — adapted here as clean structured output without noise).
- **Why not adopt directly:**
  - **Contradictory instructions:** Section 3 table states _"High (≥0.85): Load immediately. Do NOT ask"_, contradicting the top banner and Section 4 (_"Every path requires user confirmation"_).
  - Network fallback runs `npx skills add <owner/repo@skill> -g -y` (auto-confirming global third-party installs).
  - Forces an intrusive post-execution satisfaction prompt after every skill run.
  - No `LICENSE` file; stale (`2026-05-15`).

## 3. Synthesis: What Makes `suggest-skill` Durable

Combining the proven strengths while dropping every fragile or invasive piece:

| Durability Property                  | Design Choice                                                                                                                                                                                                                                    | Borrowed From                                                                                      |
| :----------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| Zero catalog drift                   | Never hardcode skill names or routing tables; scan live `SKILL.md` frontmatter from disk on every run                                                                                                                                            | `hussi9` v4 lesson + `pcx-wave` + `Liber1917`                                                      |
| Compaction-proof                     | Stateless on-demand scan — no in-memory index to lose during context compaction, no background daemon                                                                                                                                            | Avoids `pcx-wave` compaction bug & `hussi9` dead-router bug                                        |
| Cross-provider discovery             | Fixed priority scan across project → plugin source → user dirs (`.agents/skills`, `.claude/skills`, `.codex/skills`, `.cursor/skills`, `.gemini/skills`, `.config/opencode/skills`, `plugins/*/skills`), deduplicated by `name`                  | `Liber1917` scan list + `copier-mr-mise` layout                                                    |
| Semantic accuracy without an API key | The **calling LLM** performs semantic matching over the compact frontmatter list (not brittle regex/TF-IDF!), guided by task classification (type/source/artifact), domain-vs-process separation, and an evidence gate (no generic-word matches) | `hussi9` (domain/process + evidence gate) + `eric861129` (task shape) + `Liber1917` design premise |
| Safe & non-intrusive                 | Suggest-only (top 1–3 matches + 1-line reason + exact invocation form); never auto-invokes, never edits files, never runs network installs, never blocks edits                                                                                   | `pcx-wave` suggest UX + `eric861129` honesty                                                       |
| Accurate invocation UX               | Reads `disable-model-invocation` from frontmatter and marks slash-command-only skills as `/<name>`                                                                                                                                               | Repo plugin convention (`prepare-release`, `update-repo-metadata`, etc.)                           |
| Honest abstention                    | When no installed skill has concrete evidence of fit, says so clearly and points to `/find-skills` if installed (no fabricated skill names, no `-y` installs)                                                                                    | `hussi9` (0.8 abstention) + `eric861129` (availability gate)                                       |
| Minimal token & maintenance cost     | Frontmatter-only read (stops at closing `---`), never reads full bodies, zero external runtime dependencies, single `SKILL.md`                                                                                                                   | `writing-for-agents` + `pcx-wave`                                                                  |

## 4. Open Notes

- For huge personal setups (100–300+ skills) where scanning all frontmatter in a single turn gets expensive, frontmatter can be extracted cleanly with a single shell pass (`awk`/`python3` printing only `path`, `name`, `description`, `disable-model-invocation`, `triggers`/`tags`).
- If `suggest-skill` ever misses a skill whose `description:` is vague ("a useful helper"), the durable fix is improving that skill's `description:` (triggering "use when" language per `writing-for-agents`) rather than adding a private override table.
