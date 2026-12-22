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

**q001_use_docs**:
Copier boolean that includes or excludes the Docs stack in a generated project.
_Avoid_: enable_docs, with_docs

**CI provider**:
Which forge CI tree Copier keeps (`github`, `gitlab`, or `forgejo`).
_Avoid_: forge (ambiguous with Forgejo), platform

**refpinner**:
The CLI used to pin and update CI action/workflow SHAs and container image digests in this repository's root and `template/` workflows.
_Avoid_: manual SHA bump, pinact

**q007_build_cli**:
Copier boolean that includes or excludes the optional CLI release stack for a generated project.
_Avoid_: enable_cli, with_cli, build_cli

**Rust CLI Release**:
The CI workflow that builds, publishes, and signs a Rust CLI when a version tag is pushed.
_Avoid_: release.yml, cargo-dist release, packslip workflow (as a separate release job)

**Cargo Multiplatform Test**:
The CI workflow that runs Cargo tests across platforms for a CLI-enabled Rust project.
_Avoid_: cargo-tests, Rust CLI Tests, Rust Multiplatform Test
