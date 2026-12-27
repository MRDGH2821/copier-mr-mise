# Drive Rust CLI build matrix dynamically with `partial: { by: target }`

> Supersedes the `partial: { by: os }` portion of [ADR 0005](0005-anodizer-split-builds-by-os.md) and builds on the reusable `rust-cli-build.yml` split from [ADR 0006](0006-split-rust-cli-release-and-snapshot.md).

Previously, `rust-cli-build.yml` on GitHub and Forgejo hardcoded a 3-OS `strategy.matrix.include` table with fixed `os`, `runner`, and comma-separated `targets` lists while `.anodizer.yaml` set `partial: { by: os }`. Downstream projects that added or removed targets drifted from the workflow matrix unless they edited template-managed files (causing `copier update` conflicts).

`tj-smith47/anodizer-action@v1.23.5` provides a `split-matrix` output backed by `anodizer targets --json`, which ignores `partial.by: os` and always emits per-target `{ os, target, artifact }` entries (where `os` is the runner label such as `ubuntu-latest`).

## Decision

- Switch `template/.anodizer.yaml.jinja` to `partial: { by: target }` so concurrent per-target shards do not collide under `./dist/`.
- Add a `plan` job inside the reusable `rust-cli-build.yml` workflow (both GitHub and Forgejo) on `ubuntu-latest` (Bash 5+, avoiding the upstream `anodizer-action@v1.23.5` `split-matrix.sh` Bash 3.2 `config_flags[@]` unbound-variable failure on macOS). It runs `anodizer-action` with `install-only: true` and exports `outputs.matrix` from `steps.anodizer.outputs.split-matrix`.
- Drive `build.strategy.matrix` from `${{ fromJson(needs.plan.outputs.matrix) }}`, run on `${{ matrix.os }}`, name shards `Build (${{ matrix.target }})`, pass `--targets ${{ matrix.target }}` explicitly, and upload release shards as `anodizer-dist-${{ matrix.target }}`.
- Switch Forgejo `rust-cli-release.yml` to a single `actions/download-artifact` step using `pattern: anodizer-dist-*`, `merge-multiple: true`, and `path: dist` (matching GitHub).
- Keep GitLab **Rust CLI Release** single-job and tag-only (`anodizer release --clean`).

## Tradeoff

Using `partial: { by: target }` runs 6 build shards instead of 3 OS-grouped shards (including two macOS runners) in exchange for zero `jq` transformation logic, native alignment with `anodizer targets --json`, and collision-free per-target artifact directories. The upstream `anodizer-action@v1.23.5` macOS `auto-detect-deps.sh` Bash 3.2 bug remains tracked upstream and out of scope.
