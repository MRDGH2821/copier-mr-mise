---
description: Propose and update repository description and topics across GitHub, GitLab, and Forgejo/Gitea.
disable-model-invocation: true
name: update-repo-metadata
---

# Update repo metadata

Inspect the project's maintained files, compare against live repository metadata on the active **CI provider**, and update the repository description and topics only after explicit user approval.

## Steps

1. **Identify the CI provider and target repository**.
   - Read the remote URL (`git remote get-url origin`) and `.copier-answers.yml` (`q000_ci`, if present) to select `github`, `gitlab`, or `forgejo` (including Gitea instances and self-hosted hosts).
   - Resolve the exact `<owner>/<repo>` (or GitLab full path) and host before reading or writing. When multiple remotes exist or the remote looks like an upstream/fork parent, confirm the target repository with the user first.

2. **Gather project signals and current metadata**.
   - Read maintained sources that describe the project: `README.md`, dependency manifests (`package.json`, `Cargo.toml`, `pyproject.toml`), key tool/framework configs, and (when present) non-identifying `.copier-answers.yml` flags.
   - Fetch the current description and topics using the **CI provider** command in [CI provider commands](#ci-provider-commands).
   - If the required CLI or token is missing/unauthenticated, continue through Step 4 locally and print the ready-to-run command(s) instead of failing silently or prompting for raw secrets in chat.

3. **Draft the proposed description and topics**.
   - **Description**: one concise sentence (aim for ≤ 160 chars; stay within GitHub's 350-char, GitLab's 2000-char, and Forgejo/Gitea's 255-char limits) stating what the project does and its primary stack.
   - **Topics (merge by default)**:
     - Keep every existing topic that still accurately describes the project.
     - Propose additions strictly grounded in maintained files (language, framework, runtime, core tool, domain).
     - List any suggested removals separately with a one-line reason (stale or inaccurate).
     - Normalize every topic to lowercase kebab-case (`[a-z0-9-]`, no leading/trailing hyphens, ≤ 50 chars each, max 20 topics total on GitHub).

4. **Confirm before mutating remote metadata**.
   - Present:
     - Target host and `<owner>/<repo>`
     - **Current** vs. **Proposed** description
     - Topics grouped as **Keep**, **Add**, and **Remove** (plus the resulting merged list for GitLab/Forgejo/Gitea, which replace the full array)
     - The exact command or API request that will run
   - Wait for explicit user approval (and apply any edits the user requests) before executing any write operation.

5. **Apply and verify**.
   - Run the approved command for the active **CI provider**.
   - Re-read the live description and topics and report the verified result. If the update fails due to permissions or auth, report the exact error and leave the ready-to-run command for the user.

## CI provider commands

Use the row matching the detected **CI provider**. Never print or log auth tokens.

| CI provider                           | Read current metadata                                                                                                                                     | Update metadata                                                                                                                                                                                                                                                                                             |
| :------------------------------------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **GitHub** (`gh`)                     | `gh repo view <owner>/<repo> --json nameWithOwner,description,repositoryTopics`                                                                           | `gh repo edit <owner>/<repo> --description "<desc>"` plus `--add-topic "<a,b>"` and/or `--remove-topic "<c,d>"` (omit empty flags)                                                                                                                                                                          |
| **GitLab** (`glab`)                   | `glab api projects/:fullpath --jq '{path_with_namespace, description, topics}'`                                                                           | `glab api -X PUT projects/:fullpath -f description="<desc>" -F 'topics=["<t1>","<t2>"]'` (full merged list; use `-F 'topics=[]'` for zero topics; verified on `glab v1.141.0`)                                                                                                                              |
| **Forgejo / Gitea** (`fj` / REST API) | Description: `fj repo view <owner>/<repo>` (or `GET <base-url>/api/v1/repos/<owner>/<repo>`); topics: `GET <base-url>/api/v1/repos/<owner>/<repo>/topics` | Description: `fj repo edit <owner>/<repo> -d "<desc>"` (or `PATCH <base-url>/api/v1/repos/<owner>/<repo>` with `{"description":"<desc>"}`); topics: `PUT <base-url>/api/v1/repos/<owner>/<repo>/topics` with `{"topics":["<t1>","<t2>"]}` (full merged list — `fj` has no topics command as of `fj v0.7.0`) |
