# Copier mr-mise

Language for this Copier template and the repository that owns it: optional project stacks, mise-managed tools, and the Docs site.

## Language

**Docs site**:
The static documentation site built by the selected Docs engine and published to Pages. Distinct from other files that happen to live under `docs/`.
_Avoid_: Project docs (when meaning agent notes)

**Docs engine**:
The tool that builds a Docs site: `zensical` or `starlight`, selected by `q002_docs_engine`.
_Avoid_: Docs builder, docs generator

**Docs source**:
Markdown, MDX, and assets that feed the Docs site. Each Docs engine defines where its Docs source lives.
_Avoid_: docs folder (ambiguous with non-site content under `docs/`)

**Docs version**:
The Docs site content frozen for one signed `v*` version tag. It describes the codebase at that tag and stays readable after later releases.
_Avoid_: docs snapshot, old docs, archived docs

**Next-release Docs source**:
The live Docs source that describes the upcoming signed `v*` release and that release's codebase. It must match that release before the release tag is prepared.
_Avoid_: latest docs, current docs, unreleased docs

**Docs stack**:
The optional Copier bundle for a Docs site: the selected Docs engine's dependencies and config, Docs source, tooling, and docs CI workflows.
_Avoid_: Documentation feature, zensical option

**q001_use_docs**:
Copier boolean that includes or excludes the Docs stack in a generated project.
_Avoid_: enable_docs, with_docs

**q002_docs_engine**:
Copier choice that selects the Docs engine when `q001_use_docs` is enabled: `starlight` (default) or `zensical`.
_Avoid_: docs builder, docs provider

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
The CI workflow that merges, publishes, and signs release assets when a `v*` version tag is pushed. On GitHub and Forgejo it calls the shared reusable `rust-cli-build.yml` workflow with `snapshot: false`; on GitLab it remains single-job.
_Avoid_: release.yml, cargo-dist release, packslip workflow (as a separate release job)

**Rust CLI Snapshot**:
The CI workflow on GitHub and Forgejo that runs dynamic per-target Rust CLI snapshot builds on `main`, `master`, or `dev` pushes and pull requests when Rust build paths change. Calls the shared reusable `rust-cli-build.yml` workflow with `snapshot: true`.
_Avoid_: PR release workflow, rust-cli-check

**Cargo Multiplatform Test**:
The CI workflow that runs Cargo tests across platforms for a CLI-enabled Rust project.
_Avoid_: cargo-tests, Rust CLI Tests, Rust Multiplatform Test
