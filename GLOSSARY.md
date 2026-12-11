# Copier mr-mise

Language for this Copier template and the repository that owns it: optional project stacks, mise-managed tools, and the Zensical documentation site.

## Language

**Docs site**:
The Zensical-built static documentation site published to Pages. Distinct from other files that happen to live under `docs/`.
_Avoid_: Project docs (when meaning agent notes)

**Docs source**:
Markdown and assets that feed the Docs site. Their directory is the Zensical `docs_dir`.
_Avoid_: docs folder (ambiguous with non-site content under `docs/`)

**Docs stack**:
The optional Copier bundle for a Docs site: mise Zensical pin, `zensical.toml`, Docs source, and platform docs workflows.
_Avoid_: Documentation feature, zensical option

**use_docs**:
Copier boolean that includes or excludes the Docs stack in a generated project.
_Avoid_: enable_docs, with_docs

**Repository owner**:
The forge account or group that owns the git repository. Shared by git-cliff remotes and derived Docs site URLs.
_Avoid_: org, user, namespace (when meaning this Copier answer)

**Repository name**:
The repository's name on the forge. Shared by git-cliff remotes and derived Docs site URLs.
_Avoid_: project_name (that is the human project title, not necessarily the forge repo slug)

**Repository URL**:
The HTTPS clone/browse URL of the git repository on the forge. Default is built from CI provider, repository owner, and repository name; the user can override it.
_Avoid_: homepage, site_url (those are the Docs site URL, not the git remote)

**CI provider**:
Which forge CI tree Copier keeps (`github`, `gitlab`, or `forgejo`). Selects which cliff remote is filled and which Pages URL formula applies.
_Avoid_: forge (ambiguous with Forgejo), platform

**refpinner**:
The CLI used to pin and update CI action/workflow SHAs in this repository's workflows.
_Avoid_: manual SHA bump, pinact
