---
description: Pull template improvements, updated tool pins, and migrations into
  an existing project with copier update.
slug: 0.44.0/how-to/update-project
title: Update an Existing Project
---

Use `copier update` to pull template improvements, updated tool pins, and migrations into a repository that was previously scaffolded from `copier-mr-mise`.

## Before You Update

1. Ensure your working tree is clean (`git status`), because Copier requires a clean Git repository to apply updates cleanly.
2. Review recent template releases in the [CHANGELOG](https://github.com/MRDGH2821/copier-mr-mise/blob/main/CHANGELOG.md) to see what changed and whether any manual steps apply.

## Run `copier update`

From your project root:

```sh
mise exec copier -- copier update
```

To accept your existing answers without re-prompting:

```sh
mise exec copier -- copier update --defaults
```

> **New questions and `--defaults`:** When a template update adds a question, `--defaults` uses the template default for it. For example, `q002_docs_engine` defaults to `starlight`; existing Zensical projects must pass `-d q002_docs_engine=zensical` or run the update interactively.
>
> **Automatic migrations:** `copier.yml` defines unversioned `_migrations` gated by `when` (`before` or `after`). Copier runs them automatically during `copier update` (for example, moving legacy root config files into `.config/` or migrating `mise.toml` to `.config/mise/config.toml`).

## Re-install Tools and Hooks

After merging any conflicts and committing the update, refresh your local environment:

```sh
mise install
mise exec hk -- hk check --all
```

If you enabled `q010_use_ai`, also run `mise run ai-setup` to sync Capa-managed skills and rules.
