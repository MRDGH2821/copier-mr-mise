# Releasaurus (`robgonnella/releasaurus`): Git Backend, Forges, and GPG-Signed Tags

> **Research date:** 2026-12-26
> **Target repository:** <https://github.com/robgonnella/releasaurus> (docs: <https://releasaurus.rgon.io/>, core crate: <https://docs.rs/releasaurus-core/>)
> **Scope & evidence limits:** Read [Evidence & Tooling Limits](#evidence--tooling-limits) before relying on unverified internal implementation claims.

## Executive Summary

| Question                                                                         | Finding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Confidence                                                                                  |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| **Q1. Does Releasaurus invoke the `git` CLI, `git2`/`gix`, or forge HTTP APIs?** | **Confirmed via `book/src/library-api.md` and `book/src/commands.md` (Context7 `/robgonnella/releasaurus`).** Remote forge operations call each forge's HTTP API via the `Forge` trait (`create_commit`, `tag_commit`, `create_release`). Local operations (`LocalRepo`) run against a local **`git2`** (`libgit2`) repository — not the `git` CLI. Hybrid mode (`--local-path`) performs git operations against the local clone while creating PRs and releases via the forge API.      | **High** (confirmed in `book/src/library-api.md` and `book/src/commands.md`)                |
| **Q2. Can Releasaurus create GPG-signed tags (or commits)?**                     | **No.** Zero native GPG-signing config/flags/docs exist; **none** of the forge tag-creation REST APIs (GitHub, GitLab, Gitea/Forgejo) accept a GPG signature payload; and **`git2` (`libgit2`) does not support GPG tag signing** (`git_tag_create` creates unsigned annotated tags only, ignoring `tag.gpgsign = true`). GitHub GraphQL `createCommitOnBranch` auto-signs _commits_ server-side, not tags (whether Releasaurus uses it is unverified).                                  | **High**                                                                                    |
| **Q3. Can Releasaurus accept a pre-existing `git tag -s` signed tag?**           | **Unverified from source.** `book/src/commands.md` states `releasaurus release` "validates the release commit, creates and pushes the git tag, and publishes the release", and warns that `release-direct` tags "will collide with the one `release` later tries to create". If you need guaranteed GPG-signed tags, use `release-pr` → merge → `git tag -s` + `git push` → forge CLI/API release creation (`gh release create --verify-tag`, `glab release create`, Forgejo/Gitea API). | **Medium** (collision warning confirmed; exact `tag_commit` existing-tag branch unverified) |

---

## Addendum: Parent-Session Context7 Verification (`book/src/library-api.md` & `book/src/commands.md`)

Verified directly against Context7 `/robgonnella/releasaurus` in the parent session:

- `book/src/library-api.md`: `LocalRepo` runs against a local **`git2`** repository (not `git` CLI). Forge implementations implement the `Forge` trait, including `async fn tag_commit(&self, _: &str, _: &str) -> Result<()>` and `create_commit`.
- `book/src/commands.md`:
  - `release`: _"Validates the release commit, creates and pushes the git tag, and publishes the release on your forge. Reads the release notes directly from the merged PR body."_
  - `--local-path` (Hybrid Mode): _"performs git operations (reading commits/tags/files, creating branches, committing, pushing) against a local clone, while still creating real PRs and releases via the forge API."_
  - `release-direct` warning: _"the tag `release-direct` creates will collide with the one `release` later tries to create for the merged PR."_
- Implication: because both `libgit2` (`git2`) and all three forge tag-creation REST APIs cannot create GPG-signed tags, Releasaurus cannot satisfy a hard GPG-signed git tag requirement on its own.

## Evidence & Tooling Limits

This report was produced strictly from web search results (`search_web`). Two primary inspection paths were unavailable in this subagent session:

1. **Context7 MCP (`context7_2b804dfc`):** Not registered in this session's Capa MCP index (`capa/search` returned no matches for `context7` or `docs`, and a follow-up `capa/search` timed out waiting for user permission).
2. **Direct HTTP / raw source reads:** Standard sandbox blocks outbound network access, and shell `curl` was not used per task instructions.

Because `search_web` returns synthesized summaries rather than verbatim Rust source files, this report separates:

- **Confirmed primary-source facts** (official forge API specs, `libgit2` behavior, GitHub Releases entries, crate/module existence, indexed CLI/config docs).
- **Unverified source-code details** (exact lines in `Cargo.toml`, `src/`, `crates/`, `book/src/`, and whether Releasaurus's internal Rust code calls `std::process::Command::new("git")`, `git2`, `gix`, or specific forge mutation endpoints).

---

## Confirmed Repository Context (v1.x)

- **Repository & docs:** [github.com/robgonnella/releasaurus](https://github.com/robgonnella/releasaurus), [releasaurus.rgon.io](https://releasaurus.rgon.io/), [crates.io/crates/releasaurus](https://crates.io/crates/releasaurus), [docs.rs/releasaurus-core](https://docs.rs/releasaurus-core/).
- **Version line:** `v1.0.0` restructured `releasaurus.toml` (breaking change vs. `v0.22.x`), followed by `v1.2.x`, `v1.3.0` (Helm chart updater), and `v1.4.x` (`v1.4.0` `%i` strftime counter, `v1.4.1` GitLab insecure scheme/port fix, `v1.4.2` changelog formatting). Source: [GitHub Releases](https://github.com/robgonnella/releasaurus/releases).
- **Configuration schema:** Published at `https://raw.githubusercontent.com/robgonnella/releasaurus/refs/heads/main/schema/schema.json` (linked via `#:schema`). Note: search summaries contradicted each other on whether `[repository] git_user` exists in the current schema — treat `git_user` as **unverified** until reading `schema/schema.json` directly.
- **Release notes confirming forge & local-forge internals** ([GitHub Releases](https://github.com/robgonnella/releasaurus/releases)):
  - PR #407: fixed listing correct file paths for the first commit in the **local forge**.
  - PR #401: fixed searching tags in **local** and Azure forges.
  - PR #410: matches tag prefixes literally in every forge.
  - PR #412: resolves annotated tags to their commits in Azure DevOps.
  - PR #405: matches GitLab tags by exact name in `get_tag`.
  - PR #396, PR #398: follows `Link` headers / fixes pagination when paging Gitea and Forgejo tags.
  - PR #415: standardized 8-character short commit IDs across every forge.

---

## Q1: Commit & Tag Creation Backend by Command, Mode, and Forge

### Commands & Modes Documented

Indexed Releasaurus documentation (via [Context7 index](https://context7.com/robgonnella/releasaurus) and [GitHub Releases](https://github.com/robgonnella/releasaurus/releases)) references:

- **`release-pr`** — Opens/updates a release Pull Request with bumped version manifests and changelog for review.
- **`release-direct`** — Bypasses the release PR; bumps versions, tags, and publishes the release directly.
- **`release`** — Finalizes/publishes the release (typically after the release PR is merged).
- **`get next-release`** — Previews the next release (e.g., JSON output); documented example uses local forge:
  `releasaurus get next-release --forge local --repo "."`
- **Hybrid mode (`--local-path`)** — Documented as requiring full git history (`fetch-depth: 0` in CI checkout) for local git operations alongside a remote forge.

### Backend Matrix

| Mode / Forge                                | Confirmed Mechanism                                                                                                                                                                     | Unverified Source Detail                                                                                                                                                                          |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Remote `github`                             | API-driven forge module (`releasaurus_core::forge::github` on [docs.rs](https://docs.rs/releasaurus-core/latest/releasaurus_core/forge/github/))                                        | Whether commits use GraphQL `createCommitOnBranch` vs. REST `git/commits` / `contents`; whether tags use REST `git/tags` + `git/refs` vs. `releases` `tag_name`.                                  |
| Remote `gitlab`                             | API-driven forge module (`releasaurus_core::forge::gitlab` on [docs.rs](https://docs.rs/releasaurus-core/latest/releasaurus_core/)); exact tag lookup `get_tag` confirmed in PR #405    | Exact commit & tag REST endpoints invoked.                                                                                                                                                        |
| Remote `gitea` / `forgejo`                  | API-driven forge module (`releasaurus_core::forge::gitea` on [docs.rs](https://docs.rs/releasaurus-core/latest/releasaurus_core/)); `Link` header pagination confirmed in PR #396/#398  | Whether `forgejo` shares the `gitea` module and exact tag/commit endpoints invoked.                                                                                                               |
| `--forge local`                             | Dedicated module `releasaurus_core::forge::local` on [docs.rs](https://docs.rs/releasaurus-core/latest/releasaurus_core/forge/local/); local commit/tag fixes confirmed in PR #407/#401 | Whether v1.x implements `forge::local` via `git2` (`libgit2`), `gix`, or `std::process::Command::new("git")`. (`v0.10.0` used `git2` per [crates.io](https://crates.io/crates/releasaurus-core).) |
| Hybrid mode (`--local-path`)                | Requires `fetch-depth: 0` in CI checkout (Context7 index)                                                                                                                               | Whether `--local-path` only reads/computes history & files locally while committing/tagging via forge APIs, or invokes local git writes.                                                          |
| `release` / `release-pr` / `release-direct` | All three subcommands exist in v1.x docs/announcements                                                                                                                                  | Exact per-command difference in commit/tag creation calls across remote, `--local-path`, and `--forge local`.                                                                                     |

---

## Q2: GPG-Signed Tags & Commits

### 1. Releasaurus Native Options / Flags / Config

- Searches across `github.com/robgonnella/releasaurus`, `releasaurus.rgon.io`, and Context7-indexed documentation returned **zero** matches for `gpg`, `gpgsign`, `user.signingkey`, `git tag -s`, `signing`, or `verified`.
- No Releasaurus config key, CLI flag, or environment variable for enabling GPG signing was found in indexed documentation or release notes.
- **Caveat:** Absence in web search results is **not** proof that no flag or env var was added recently or exists unindexed in source.

### 2. Why `tag.gpgsign` / `commit.gpgsign` May Have No Effect

- **If Releasaurus uses forge HTTP APIs (normal remote mode):** Local `.gitconfig` settings (`tag.gpgsign`, `commit.gpgsign`, `user.signingkey`) are completely ignored because no local `git` process runs.
- **If Releasaurus still uses `git2` (`libgit2`) for `--forge local`:** `libgit2` **does not natively support GPG tag signing** (`git_tag_create` creates unsigned annotated tags only; no GPG binary wrapper is built into `libgit2` — [libgit2 API reference](https://libgit2.org/libgit2/#HEAD/group/tag/git_tag_create)). Therefore, setting `tag.gpgsign = true` in git config will **not** sign tags created through `git2`.
- **Only if Releasaurus shells out to the `git` CLI** (`std::process::Command::new("git")`) for `git tag` / `git commit` would `tag.gpgsign` / `commit.gpgsign` / `user.signingkey` apply automatically. **That shell-out was not verified from source.**

### 3. Server-Side Signing Behavior of Each Forge API

Regardless of Releasaurus's internal plumbing, the upstream forge APIs impose hard limits on server-side GPG signing:

| Forge               | Commit API Signing                                                                                                                                                                          | Tag API Signing                                                                                                                                                                                                                                                                                                                       | Primary Source                                                                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GitHub**          | GraphQL `createCommitOnBranch` **automatically signs commits server-side** ("Verified", tied to the authenticated API credential; no custom author/committer or local GPG/SSH key payload). | REST `POST /repos/{owner}/{repo}/git/tags` **does not accept a signature payload**; created tag objects report `verification.verified: false`, `reason: "unsigned"`. Verified annotated tags must be created locally (`git tag -s`) and pushed (`git push`). (Lightweight tags inherit verification status from their target commit.) | [GitHub REST API: Create a tag object](https://docs.github.com/en/rest/git/tags#create-a-tag-object); GitHub GraphQL `createCommitOnBranch` docs               |
| **GitLab**          | N/A (depends on endpoint used; GitLab verifies pushed GPG/SSH/X.509 signatures).                                                                                                            | REST `POST /projects/:id/repository/tags` takes `tag_name`, `ref`, optional `message` — **no GPG signature parameter**. Signed tags must be created locally (`git tag -s`) and pushed.                                                                                                                                                | [GitLab REST API: Repository tags](https://docs.gitlab.com/ee/api/tags.html#create-a-new-tag)                                                                  |
| **Gitea / Forgejo** | Server-side `[repository.signing]` can sign server-initiated operations (e.g., merges, web edits) if configured by the instance admin.                                                      | REST `POST /repos/{owner}/{repo}/tags` (`CreateTagOption`: `tag_name`, `target`, `message`) — **no signature parameter**. Signed tags must be created locally (`git tag -s`) and pushed.                                                                                                                                              | [Forgejo Signing docs](https://forgejo.org/docs/latest/admin/config-cheat-sheet/#repositorysigning-repositorysigning); Gitea/Forgejo Swagger `CreateTagOption` |

### 4. GitHub Issues & PRs Mentioning GPG / Signing

- Web searches scoped to `site:github.com/robgonnella/releasaurus/issues` and `site:github.com/robgonnella/releasaurus/pull` for `gpg`, `sign`, `signing`, `verified`, and `tag -s` returned **no matching indexed issues or PRs**.
- **Caveat:** GitHub issue/PR search engines often omit closed or low-traffic issues from public web indices; query the repository directly via GitHub API / `gh` / browser to confirm exhaustively.

---

## Q3: Split Workflow (`release-pr` + External `git tag -s`) & Pre-Existing Tags

- **Known building blocks:**
  - `releasaurus release-pr` prepares version bumps and `CHANGELOG.md` in a PR.
  - `releasaurus get next-release` exposes upcoming release metadata (including JSON output) for downstream CI scripts.
  - Once the release PR is merged, a local/CI step can run `git tag -s <tag> -m ... && git push origin <tag>` to create a genuinely GPG-signed annotated tag on all four forges (GitHub, GitLab, Gitea, Forgejo).
- **Unverified critical question:** Whether `releasaurus release` (after you already pushed a GPG-signed tag) **accepts/reuses the existing tag** and only creates the forge Release entry, **or fails** trying to create the tag itself. Neither behavior could be confirmed without inspecting the `release` command implementation and each forge's `create_tag` / `create_release` methods.
- **Guaranteed fallback if `releasaurus release` cannot reuse pre-existing tags:** Use `releasaurus release-pr` + `releasaurus get next-release` to drive version bumps/changelog/metadata, then create the signed tag with `git tag -s` and publish the forge release via the forge's own CLI/API (`gh release create --verify-tag`, `glab release create`, Forgejo/Gitea API).

---

## Gaps to Verify Directly (1-Pass Checklist)

If direct GitHub/Context7 access is available in the caller session, inspect these exact targets to close every unverified item in this report:

1. `Cargo.toml` and `crates/releasaurus-core/Cargo.toml` (or workspace manifest) — confirm `git2` vs `gix` vs no git crate vs `std::process::Command`.
2. `releasaurus-core/src/forge/local/` — confirm how commits and tags are written and whether `Command::new("git")` or `git2` is used.
3. `releasaurus-core/src/forge/{github,gitlab,gitea}/` — confirm exact commit mutation (GitHub GraphQL `createCommitOnBranch` vs REST) and tag creation endpoints, plus behavior when a tag already exists.
4. `src/cli/` / `release` / `release-pr` / `release-direct` command handlers — confirm how `--local-path` and `--forge local` route commit/tag operations.
5. `schema/schema.json` — confirm whether `[repository] git_user` or any signing option exists.
6. GitHub Issues/PRs search directly on `robgonnella/releasaurus` for `gpg`, `sign`, `signing`, `verified`, `tag -s`.
