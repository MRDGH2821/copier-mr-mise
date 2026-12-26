---
description: Draft and file scrubbed feedback issues to MRDGH2821/copier-mr-mise.
disable-model-invocation: true
name: file-copier-mr-mise-feedback
---

# File copier-mr-mise feedback

Draft and file feedback (bugs, feature requests, template drift, or hook/linter quirks) against `MRDGH2821/copier-mr-mise` using scrubbed context, duplicate checks, and explicit confirmation.

## Steps

1. **Gather safe template context**.
   - If `.copier-answers.yml` exists, apply a **strict allowlist**: include only `_commit` and non-identifying `q*` boolean/choice option flags (`q000_ci`, `q001_use_docs`, `q002_docs_engine`, `q004_use_typst`, `q005_use_python`, `q005_use_rust`, `q007_build_cli`, `q010_use_ai`, `q010_use_orca`, `q010_use_taste_skill`, or equivalent non-identifying boolean/choice flags).
   - Exclude `q000_project_name`, `q000_project_slug`, `_src_path`, and any unknown keys by default. Ask the user explicitly before including any excluded field.
   - For bug reports, gather relevant local tool versions (`copier --version`, `mise --version`, and `hk --version` when installed) and concise config or log snippets. Scrub secrets, tokens, email addresses, repo-specific identifiers, and private/absolute paths (for example, replace home directories with `<home>` and repository names with `<repo>`).

2. **Check `gh` availability and duplicates**.
   - Check whether `gh` is installed and authenticated (`gh auth status`).
   - If `gh` is available and authenticated, query open issues in `MRDGH2821/copier-mr-mise` (`gh issue list -R MRDGH2821/copier-mr-mise --state open`) and flag potential duplicates.
   - If `gh` is unavailable or unauthenticated, state that the remote duplicate check was skipped, complete Steps 3–4 locally, output the ready-to-paste draft(s) along with suggested labels and `gh issue create -R MRDGH2821/copier-mr-mise --body-file <file>` commands, and stop without posting or failing.

3. **Split unrelated items**.
   - Separate distinct bugs, template drift items, or feature ideas into one draft issue per topic.

4. **Format drafts to match repository issue templates**.
   - Target `MRDGH2821/copier-mr-mise` only.

   - Clearly separate **verified facts** from **open design questions** for triage (in _Additional context_ or labeled subsections).

   - **Bug reports** — title `[BUG]: <summary>`, labels `bug` and `needs-triage`, sections matching `.github/ISSUE_TEMPLATE/bug_report.yml`:
     - `### What happened?` (include expected behavior)
     - `### Steps to reproduce`
     - `### When did this happen?` (`Generating a new project (copier copy)`, `Updating an existing project (copier update)`, or `Working in this repo (copier-mr-mise itself)`)
     - `### Copier version`
     - `### mise version`
     - `### Relevant log output` (scrubbed `shell` block; note `hk --version` here or in _Additional context_ when relevant)
     - `### Additional context` (allowlisted `.copier-answers.yml` subset, verified facts, and open design questions)

   - **Feature requests / enhancements** — title `[REQUEST]: <summary>`, labels `enhancement` and `needs-triage`, sections matching `.github/ISSUE_TEMPLATE/feature_request.yml`:
     - `### What problem does this solve?`
     - `### Proposed solution`
     - `### Alternatives considered`
     - `### Additional context` (allowlisted `.copier-answers.yml` subset, verified facts, and open design questions)

   - End every draft body with the mandatory AI attribution trailer per `.config/capa/rules/ai-attribution.md` (using the model provider's noreply domain, not the harness provider's):

     ```txt
     Assisted-by: <Model full Name and version> via <Harness> <noreply@provider-domain>
     ```

5. **Confirm before posting**.
   - Show every drafted title, intended label set, complete body, and any potential duplicate issue matches.

   - Require explicit user approval before running any `gh issue create` command.

   - For each approved draft, write the body to a temporary file and pass it via `--body-file`:

     ```sh
     gh issue create -R MRDGH2821/copier-mr-mise --title "<title>" --label "<type>" --label "needs-triage" --body-file "<file>"
     ```

   - Remove temporary body files after posting.

6. **Handle label permissions gracefully**.
   - Attempt to apply `bug` or `enhancement` plus `needs-triage`.
   - If label application fails due to caller permissions, retry without `--label` (`gh issue create -R MRDGH2821/copier-mr-mise --title "<title>" --body-file "<file>"`) and tell the user which labels to apply or suggest manually.
   - Return the created issue URL(s).
