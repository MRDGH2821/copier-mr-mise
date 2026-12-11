# Copier mr-mise

`copier-mr-mise` is a [Copier](https://copier.readthedocs.io/en/stable/) template for [mise](https://mise.jdx.dev/)-managed repositories with `hk` Git hooks, MegaLinter, Conventional Commits via Cocogitto, and optional language, Docs, AI, and Orca stacks.

## Documentation Map

This Docs site follows the [Diátaxis](https://diataxis.fr/) framework so you can jump straight to what you need:

- **[Tutorials](tutorials/first-project.md)** — Step-by-step lessons to scaffold your first repository and verify that tools and hooks work.
- **[How-to Guides](how-to/update-project.md)** — Task-focused recipes for updating existing projects, toggling optional stacks, configuring CI and releases, and maintaining the template.
- **[Reference](reference/copier-options.md)** — Complete tables of `copier.yml` options, `mise` tasks, `hk` hooks, and the repository layout.
- **[Explanation](explanation/architecture.md)** — Background on how the root template and `template/` directory interact, and why the optional stacks are structured the way they are.

## Quick Start

```sh
mise exec copier -- copier copy gh:MRDGH2821/copier-mr-mise "/path/to/folder"
```

> **Prerequisites:** Install [mise](https://mise.jdx.dev/getting-started.html) before running Copier. The post-copy tasks also use `uvx` (for `lic`) and `mise` to localize install scripts for non-GitHub CI providers.
