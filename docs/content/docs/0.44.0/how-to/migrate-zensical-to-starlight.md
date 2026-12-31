---
description: Manually migrate an existing generated repository from Zensical to
  Starlight Docs.
slug: 0.44.0/how-to/migrate-zensical-to-starlight
title: Migrate from Zensical to Starlight
---

There is no automated migration from Zensical to Starlight. Follow these steps to switch an existing project scaffolded with `q002_docs_engine=zensical` to Starlight.

## Prerequisites

- Your working tree is clean (`git status`).
- `mise` is installed and trusted in the repository.

## 1. Switch the Copier answer

Update the project and select `starlight` as the Docs engine:

```sh
mise exec copier -- copier update -d q001_use_docs=true -d q002_docs_engine=starlight
```

Copier adds the Starlight scaffold (`astro.config.mjs`, `tsconfig.json`, `docs/content.config.ts`, `docs/content/docs/index.mdx`, `docs/assets/`, `docs/public/favicon.svg`, `tests/docs.test.ts`, `.config/mise/conf.d/starlight-docs.toml`, and `<ci>/workflows/starlight-docs.yml`) and removes the Zensical config and workflow files.

## 2. Configure `astro.config.mjs`

1. Replace `__FILL_ME_IN__` in `site` with your Pages origin (for example `https://<owner>.github.io`).
2. Confirm `base` matches your repository subpath (use `"/"` for a Forgejo repository named `pages`).
3. Translate your `nav` array from the old `zensical.toml` into Starlight's `sidebar` array using document slugs without file extensions (for example `"how-to/configure-ci"`).

## 3. Move pages into `docs/content/docs/`

Move every Markdown page from `docs/src/` to `docs/content/docs/`:

1. Add YAML frontmatter with `title` and `description` to each page.
2. Remove the duplicate `# Title` heading from the body — Starlight renders `title` as the page `<h1>` and `rumdl` accepts frontmatter `title` for `MD041`.
3. Rewrite relative `.md` links to root-relative URLs that start with your `base` path and end with `/` (for example `/<project-slug>/how-to/configure-ci/`). Starlight does **not** automatically prepend `base` to `hero.actions[].link` in frontmatter, so include `base` there as well.
4. For tabbed pages, rename `.md` to `.mdx`, import `{ TabItem, Tabs } from "@astrojs/starlight/components"`, and convert `=== "Label"` blocks to `<Tabs>` / `<TabItem label="Label">`.
   - Replace HTML comments (`<!-- ... -->`) with MDX comments (`{/* ... */}`) or remove Zensical-only comments such as `rumdl-disable MD046`.
   - Keep `<TabItem>` and `</TabItem>` unindented with no extra blank lines between sibling tabs if Astro's `satteri` processor panics or drops tabs.
   - Keep `**/*.mdx` in `bunfig.toml`'s `[fmt].ignorePatterns` so `bun fmt` does not collapse bullet lists inside `<TabItem>` blocks.

Delete `docs/src/` and the starter `docs/content/docs/index.mdx` only after moving your content.

## 4. Update repository checks and lockfiles

1. Update any path references to `docs/src/` in `.config/hk.pkl` (such as `check-placeholders` exclusions) to the new `docs/content/docs/` paths.
2. Run `mise run prepare` to install Astro, Starlight, and `sharp`, then commit the generated `bun.lock`.
3. Run `mise lock` (or `mise install`) so `pypi:zensical` is pruned from `.config/mise/mise.lock`.

## 5. Verify the build and links

```sh
mise exec -- bun run docs:build
mise exec -- bun test tests/docs.test.ts
mise run check
```

Check the generated `dist/` output to confirm every tab renders with intact lists and every internal link starts with your `base` path.

## Next steps

- Review [Enable or Toggle Optional Stacks](/copier-mr-mise/0.44.0/how-to/enable-optional-stacks/) for the full Starlight file footprint.
- Review [Configure CI](/copier-mr-mise/0.44.0/how-to/configure-ci/) for Pages publishing setup on GitHub, GitLab, or Forgejo.
