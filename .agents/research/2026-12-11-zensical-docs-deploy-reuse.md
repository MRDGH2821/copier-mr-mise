# Zensical docs deploy: reuse root mise + Pages infra

Researched on 2026-12-11 how generated projects should publish Zensical docs using this repository's existing mise-based CI patterns instead of the pip-based workflows currently in the Copier template.

## Findings

- **Zensical builds static output with `zensical build`; default output directory is `site`.** The build command accepts `--clean` and `--strict`; `--clean` clears the build cache before rebuilding. [Zensical: Build](https://zensical.org/docs/usage/build/)
- **Official Zensical publishing examples install the CLI with `pip install zensical` (GitHub Actions, GitLab CI) and upload the `site` directory to Pages.** GitHub's example uses a single deploy job with `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`; GitLab's example uses a `pages` job with `pages: publish: site`. [Zensical: Publish your site](https://zensical.org/docs/publish-your-site/)
- **`zensical new` scaffolds `docs/`, `zensical.toml`, and a default `.github/workflows/docs.yml` that follows those pip-based examples**—not mise. [Zensical: Create your site](https://zensical.org/docs/create-your-site/)
- **Default `docs_dir` is `docs` (must not be `.`).** Projects can set another subdirectory (for example `docs/src`) in `zensical.toml`. [Zensical: Basics — `docs_dir`](https://zensical.org/docs/setup/basics/)
- **The mise `pypi` backend installs PyPI CLIs such as Zensical into isolated tool environments using uv (or pipx), and pairs with pinned `python` and `uv` tools in project config.** Version-only or full dependency graphs are recorded in `mise.lock` with sidecar `uv.lock` files under `.config/mise/locks/`. [mise: pypi backend](https://mise.jdx.dev/dev-tools/backends/pypi.html)
- **mise CI guidance: use the same `mise.toml` / `.config/mise` layout locally and in CI; run tools via `mise exec` or `mise run`; commit a lockfile and install with `mise install --locked`.**
  On GitHub Actions, `jdx/mise-action` installs mise and project tools; when a repo lockfile is present it runs `mise install --locked` automatically.
  On GitLab, this repository's template already uses the official `jdxcode/mise` image and a committed `./bin/mise` wrapper with `.mise/` caching.
  [mise: Continuous integration](https://mise.jdx.dev/continuous-integration.html);
  [mise-action: Lock files and inputs](https://github.com/jdx/mise-action/blob/main/README.md)
- **This Copier template repository (root) already pins Zensical and builds docs through mise on GitHub Pages**, not pip: `jdx/mise-action` then `mise exec pypi:zensical -- zensical build --clean --strict`, with deploy gated to non-PR pushes to `main` or `master`. [`.github/workflows/zensical-docs.yml`](../../.github/workflows/zensical-docs.yml#L15-L37)
- **Root mise declares Zensical in a `conf.d` fragment** with a local `docs` serve task and a pinned PyPI tool version. [`.config/mise/conf.d/zensical-docs.toml`](../../.config/mise/conf.d/zensical-docs.toml#L1-L5)
- **Root `mise.lock` records `pypi:zensical` 0.1.5 with a uv dependency graph** under `.config/mise/locks/pypi-zensical/0.1.5/`. [`.config/mise/mise.lock`](../../.config/mise/mise.lock#L891-L895); [`.config/mise/locks/pypi-zensical/0.1.5/pyproject.toml`](https://github.com/MRDGH2821/copier-mr-mise/blob/2b2229c1e2dc49a525d309c93254113cd065ee27/.config/mise/locks/pypi-zensical/0.1.5/pyproject.toml#L1-L5)
- **Template docs workflows added on this branch still use `actions/setup-python` / `python:3.13` and unpinned `pip install zensical`**,
  while sibling `mise-check` workflows on the same platforms already use mise.
  [`template/.github/workflows/zensical-docs.yml`](../../template/.github/workflows/zensical-docs.yml#L15-L19);
  [`template/.gitlab/workflows/zensical-docs.yml`](../../template/.gitlab/workflows/zensical-docs.yml#L7-L19);
  [`template/.forgejo/workflows/zensical-docs.yml`](../../template/.forgejo/workflows/zensical-docs.yml#L10-L14); contrast
  [`template/.github/workflows/mise-check.yml`](../../template/.github/workflows/mise-check.yml#L16-L20)
- **Template base mise config already includes `python`, `uv`, `lockfile = true`, and existing `pypi:` tools**, so adding `pypi:zensical` via `conf.d` matches how optional stacks (Python, Typst, AI) are composed—without a separate pip install path. [`template/.config/mise/config.toml`](../../template/.config/mise/config.toml#L12-L51); pattern example [`template/.config/mise/conf.d/python.toml`](../../template/.config/mise/conf.d/python.toml#L1-L8)
- **Copier does not yet gate docs with a `use_*` question; docs workflows are copied with the selected CI provider directory only.** Platform-specific trees are excluded via `_exclude` rules keyed on `ci`, not on documentation. [`copier.yml`](../../copier.yml#L6-L16)
- **There is no `template/.config/mise/conf.d/zensical-docs.toml` on this branch** even though root has one; the template-only pip workflows were added without the matching mise fragment or lock sidecars. Branch commit `d55334f` touched root `conf.d` and template workflows only.

## This repository

| Area               | Root (canonical for this repo)                                                   | Template (current branch gap)                                                                                                |
| ------------------ | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Zensical install   | `pypi:zensical` pin in `.config/mise/conf.d/zensical-docs.toml`                  | No `zensical-docs.toml`; CI uses `pip install zensical`                                                                      |
| GitHub build       | `jdx/mise-action` + `mise exec pypi:zensical -- zensical build --clean --strict` | `setup-python` + `pip` + bare `zensical`                                                                                     |
| GitHub deploy gate | Non-PR, `main`/`master` only; separate `build` / `deploy` jobs                   | Any `push` uploads and deploys (no PR build-only alignment with root)                                                        |
| Path filters       | `.config/mise/config.toml`, workflow, `docs/src/**`, `zensical.toml`             | `docs/**`, `zensical.toml` only                                                                                              |
| GitLab             | (no root docs workflow)                                                          | `python:3.13` image + pip; should mirror `mise-check` image/cache/`./bin/mise`                                               |
| Forgejo            | (no root docs workflow)                                                          | pip + `git-pages/action`; should use full `https://github.com/jdx/mise-action@…` URL like `mise-check`                       |
| Lockfile           | Committed `.config/mise/mise.lock` + `locks/pypi-zensical/`                      | No committed `mise.lock` under `template/.config/mise/` (generated projects rely on `lockfile = true` to create one locally) |

**Concrete reuse target:** treat root [`.github/workflows/zensical-docs.yml`](../../.github/workflows/zensical-docs.yml) and
[`.config/mise/conf.d/zensical-docs.toml`](../../.config/mise/conf.d/zensical-docs.toml) as the GitHub reference
implementation, and transplant the **tooling** half of that pattern into each template CI file using the same
machinery as the existing `mise-check` workflows on that platform. Keep platform-specific **Pages publish** steps
already encoded in each template file (GitHub artifact + `deploy-pages`, GitLab `pages: publish: site`,
Forgejo `codeberg.org/git-pages/action`).

## Recommendation

1. **Add `template/.config/mise/conf.d/zensical-docs.toml`** mirroring root: `"pypi:zensical"` pin, `[tasks] docs = "zensical serve"`, and optionally `[tasks."docs:build"] = "zensical build --clean --strict"` if workflows should use `mise run` instead of inline `mise exec`.
2. **Refresh lock artifacts for the template tree** after adding the tool: run `mise lock` / `mise install --locked`
   from the template or sync from root pins (`mise run sync:mise` updates shared tool versions in template
   `config.toml` fragments but does not copy new `conf.d` files—those must be added explicitly).
   Commit `.config/mise/mise.lock` and `.config/mise/locks/pypi-zensical/**` for generated projects if reproducible
   CI installs are required (recommended; matches root and mise-action `--locked` behavior).
3. **GitHub — `template/.github/workflows/zensical-docs.yml`:** replace Python setup + pip with the same steps as
   [`template/.github/workflows/mise-check.yml`](../../template/.github/workflows/mise-check.yml)
   (pinned `jdx/mise-action@…`, `cache: true`), then `mise exec pypi:zensical -- zensical build --clean --strict`.
   Align deploy/upload `if:` conditions and concurrency with root
   [`.github/workflows/zensical-docs.yml`](../../.github/workflows/zensical-docs.yml#L2-L28)
   (PR builds only; deploy on non-PR `main`/`master`).
   Extend `paths` triggers to include `.config/mise/conf.d/zensical-docs.toml`, `.config/mise/mise.lock`, and
   zensical lock sidecars—not only `docs/**`.
4. **GitLab — `template/.gitlab/workflows/zensical-docs.yml`:** drop `image: python:3.13` and pip; use `jdxcode/mise` image,
   the same cache key files as
   [`template/.gitlab/workflows/mise-check.yml`](../../template/.gitlab/workflows/mise-check.yml#L18-L34),
   `./bin/mise install` (prefer `--locked` when lockfile ships), and
   `mise exec pypi:zensical -- zensical build --clean --strict` in `docs-build`; keep the existing `pages` job
   publishing `site/`.
5. **Forgejo — `template/.forgejo/workflows/zensical-docs.yml`:** replace `setup-python` + pip with `https://github.com/jdx/mise-action@…` (same pin as [`template/.forgejo/workflows/mise-check.yml`](../../template/.forgejo/workflows/mise-check.yml#L15-L17)), then the same `mise exec` build; keep existing `git-pages/action` conditions for `pages` vs named repos.
6. **Do not treat Zensical's upstream pip workflows as the source of truth for this template** once mise is the project standard; upstream examples remain valid for unpinned pip-only repos. [Zensical: Publish your site](https://zensical.org/docs/publish-your-site/)
7. **Align `paths` filters with the real `docs_dir`** chosen in shipped `zensical.toml`. Root workflow watches `docs/src/**`; template workflows watch `docs/**`. Pick one layout for the template scaffold and make workflow paths and `zensical.toml` agree. [Zensical: Basics — `docs_dir`](https://zensical.org/docs/setup/basics/)

**Human decisions**

- **`use_docs` (or similar) Copier flag** to omit workflows, `zensical.toml`, and `conf.d/zensical-docs.toml` for projects without documentation—today docs CI is always included for the selected `ci` provider.
- **Whether to ship a committed `mise.lock` in the template** for all generated projects vs. documenting a one-time `mise lock` after copy (root repo commits lockfile; template directory currently does not).
- **Strict vs. upstream build flags:** root and template CI use `--strict`; Zensical's publish doc example uses `zensical build --clean` only—keep `--strict` if the template wants CI to fail on warnings.
- **Root `docs.yml` mise-action pin (v5.5.0) vs. template `mise-check` (v5.6.0):** bump together when touching workflows.

## Sources

### In-repository

- [`.github/workflows/zensical-docs.yml`](../../.github/workflows/zensical-docs.yml)
- [`.config/mise/conf.d/zensical-docs.toml`](../../.config/mise/conf.d/zensical-docs.toml)
- [`.config/mise/config.toml`](../../.config/mise/config.toml)
- [`.config/mise/mise.lock`](../../.config/mise/mise.lock)
- [`.config/mise/locks/pypi-zensical/0.1.5/pyproject.toml`](https://github.com/MRDGH2821/copier-mr-mise/blob/2b2229c1e2dc49a525d309c93254113cd065ee27/.config/mise/locks/pypi-zensical/0.1.5/pyproject.toml)
- [`template/.github/workflows/zensical-docs.yml`](../../template/.github/workflows/zensical-docs.yml)
- [`template/.gitlab/workflows/zensical-docs.yml`](../../template/.gitlab/workflows/zensical-docs.yml)
- [`template/.forgejo/workflows/zensical-docs.yml`](../../template/.forgejo/workflows/zensical-docs.yml)
- [`template/.github/workflows/mise-check.yml`](../../template/.github/workflows/mise-check.yml)
- [`template/.gitlab/workflows/mise-check.yml`](../../template/.gitlab/workflows/mise-check.yml)
- [`template/.forgejo/workflows/mise-check.yml`](../../template/.forgejo/workflows/mise-check.yml)
- [`template/.config/mise/config.toml`](../../template/.config/mise/config.toml)
- [`template/.config/mise/conf.d/python.toml`](../../template/.config/mise/conf.d/python.toml)
- [`copier.yml`](../../copier.yml)
- [`CONTRIBUTING.md`](../../CONTRIBUTING.md) (template pin sync via `mise run sync:mise`)

### Official external

- [Zensical: Get started](https://zensical.org/docs/get-started/)
- [Zensical: Create your site](https://zensical.org/docs/create-your-site/)
- [Zensical: Basics](https://zensical.org/docs/setup/basics/)
- [Zensical: Build](https://zensical.org/docs/usage/build/)
- [Zensical: Publish your site](https://zensical.org/docs/publish-your-site/)
- [mise: pypi backend](https://mise.jdx.dev/dev-tools/backends/pypi.html)
- [mise: Continuous integration](https://mise.jdx.dev/continuous-integration.html)
- [mise-action README (lock files, inputs, caching)](https://github.com/jdx/mise-action/blob/main/README.md)
