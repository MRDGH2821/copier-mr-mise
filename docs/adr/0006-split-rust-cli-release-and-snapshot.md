# Split Rust CLI Release and Snapshot workflows on GitHub and Forgejo

> Superseded in part by [ADR 0007](0007-anodizer-dynamic-target-matrix.md): `rust-cli-build.yml` now derives a per-target matrix dynamically from `.anodizer.yaml` using `partial: { by: target }`.

Previously, **Rust CLI Release** combined `pull_request`, `push.branches` (`main`, `master`, `dev`), and `push.tags` (`v*`) in one workflow with no path filter, which ran full 3-OS native builds on unrelated changes.
Combining `tags` and `paths` in a single `on.push` trigger also risks skipping `v*` releases on Forgejo, where different filter categories are documented as evaluated with AND logic (unlike GitHub Actions, which ignores `paths` for tag pushes).

On GitHub and Forgejo, the workflows are now split into three files (all gated on `q005_use_rust` and `q007_build_cli`):

- **`rust-cli-build.yml`** (`on: workflow_call`): owns the shared 3-OS native build matrix and accepts a boolean input `snapshot` (default `false`) plus optional secret `token`, passing the provider token and uploading `anodizer-dist-<os>` artifacts only when `snapshot` is `false`.
- **`rust-cli-release.yml`** (**Rust CLI Release**): triggers exclusively on `push.tags: [v*]` with no path filter, calls `rust-cli-build.yml` with `snapshot: false`, and runs merge (plus `packslip` signing/upload on GitHub).
- **`rust-cli-snapshot.yml`** (**Rust CLI Snapshot**, plain YAML): triggers on `pull_request` and `push` for `main`, `master`, and `dev` with a restrictive Rust build path allowlist (including `rust-cli-build.yml`, `.anodizer.yaml`, `.config/mise/conf.d/rust.toml`, `.cargo/**`, `benches/**`, and `examples/**`; omitting `tests/**`, `README.md`, `CHANGELOG.md`, and `LICENSE*`),
  and calls `rust-cli-build.yml` with `snapshot: true`.

Local reusable workflows (`./.forgejo/workflows/rust-cli-build.yml`) require **Forgejo v15.0+**. GitLab **Rust CLI Release** stays single-job and tag-only per [ADR 0005](0005-anodizer-split-builds-by-os.md).
