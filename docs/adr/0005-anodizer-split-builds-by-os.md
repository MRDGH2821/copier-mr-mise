# Anodizer split builds by OS on GitHub and Forgejo

> Superseded in part by [ADR 0006](0006-split-rust-cli-release-and-snapshot.md) (workflow split) and [ADR 0007](0007-anodizer-dynamic-target-matrix.md) (`partial: { by: target }` with dynamic `plan` → `build` fan-out); GitLab single-job tag-only behavior remains active.

Generated **Rust CLI Release** workflows previously ran a single
`anodizer release --clean` job on Linux for `v*` tags only, which required
cross-compiling macOS and Windows targets from Linux and gave no build check on
pull requests or default-branch pushes.

GitHub and Forgejo workflows now explicitly set `partial: { by: os }` in
`.anodizer.yaml` and split builds across a native OS matrix (`ubuntu-latest`,
`macos-latest`, `windows-latest`), passing `--targets` for each OS architecture
pair and keeping `defaults.cross: auto` for cross-architecture builds within
each OS. On `main`, `master`, or `dev` pushes and pull requests, the matrix runs
`anodizer release --split --snapshot`; only `v*` tag pushes run
`anodizer release --merge` and any downstream `packslip` signing and upload
jobs.

Forgejo uses the same native runner labels (`ubuntu-latest`, `macos-latest`,
`windows-latest`), so Forgejo deployments must provide runners matching those
labels. GitLab stays on a single-job `v*` tag-only workflow for now until GitLab
runner topology for native macOS and Windows builds is decided.
