## Copier Template Repository context

### Project Context

- **Project**: `copier-mr-mise` — Copier 9+ template for MRDGH2821 projects
- **Purpose**: Scaffold new repos with mise tools, hk git hooks, MegaLinter, cspell, and optional AGENTS.md / capa skills
- **Usage**: `copier copy gh:MRDGH2821/copier-mr-mise "/path/to/folder"` then later `copier update`

This repository is the **template**, not a generated project. Generated files live under `template/` (`_subdirectory: template` in `copier.yml`).

When shared instructions refer to `.config/capa/rules/`, read the corresponding files under `template/.config/capa/rules/` in this repository.
Generated projects use the paths as written.

### Template repository layout

| Path                                | Purpose                                       |
| ----------------------------------- | --------------------------------------------- |
| `copier.yml`                        | Copier questions, exclusions, post-copy tasks |
| `template/`                         | Files copied into generated projects          |
| `.github/workflows/mega-linter.yml` | MegaLinter CI configuration                   |

### Copier maintenance

Many tooling files exist at the **root** (this repo) **and** under `template/` (generated projects). When you change a shared config, update both copies.
Keep shared policies in `template/.config/capa/rules/`; the root Capa configuration uses them directly. Keep Copier maintenance instructions in `.config/capa/instructions/repository.md`.

**Jinja templates** (do not break Copier syntax):

- `template/.anodizer.yaml.jinja`
- `template/.config/capa/config.yaml.jinja`
- `template/.config/hk.pkl.jinja`
- `template/.config/mise/conf.d/rust.toml.jinja`
- `template/.forgejo/workflows/rust-cli-release.yml.jinja`
- `template/.github/workflows/rust-cli-release.yml.jinja`
- `template/.gitlab/workflows/rust-cli-release.yml.jinja`
- `template/.v8rignore.jinja`
- `template/CONTRIBUTING.md.jinja`
- `template/Cargo.toml.jinja`
- `template/README.md.jinja`
- `template/astro.config.mjs.jinja`
- `template/cog.toml.jinja`
- `template/docs/content.config.ts.jinja`
- `template/docs/content/docs/how-to/keep-starlight-docs-versions.md.jinja`
- `template/docs/content/docs/index.mdx.jinja`
- `template/docs/src/index.md.jinja`
- `template/package.json.jinja`
- `template/pyproject.toml.jinja`
- `template/tests/docs.test.ts.jinja`
- `template/tsconfig.json.jinja`
- `template/zensical.toml.jinja`
- `template/{{_copier_conf.answers_file}}.jinja`

**Copier answers** (`copier.yml`): `q000_project_name`, `q000_ci` (`github`,
`gitlab`, or `forgejo`), `q001_use_docs`, `q002_docs_engine` (`starlight` default
or `zensical`, available only when `q001_use_docs` is enabled), `q004_use_typst`,
`q005_use_python`, `q005_use_rust`, `q007_build_cli` (available only when
`q005_use_rust` is enabled), `q010_use_ai`, `q010_use_orca`, and
`q010_use_taste_skill` (available only when `q010_use_ai` is enabled).
`q000_project_slug` is derived automatically (`ask: false`).
Post-copy checks mise; `lic` runs on copy; Capa installs managed agent files and
skills from `.config/capa/config.yaml`.

**Template syntax errors:**

- Ensure Jinja / Copier syntax is valid before committing
- Check for missing closing tags or brackets
- Test with `copier copy` into a throwaway directory when changing `copier.yml` or `template/`

#### Before changing the template

1. Consider impact on users who will generate projects from this template
2. If the file also exists under `template/`, update both (including `template/.config/capa/` when changing these instructions)

#### Dependency configuration

- Update relevant configuration files in **root and** `template/`

#### Template validation

- Test template rendering with Copier when template files change
