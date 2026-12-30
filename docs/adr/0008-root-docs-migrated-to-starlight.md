# Migrate root Docs site to Starlight while keeping Zensical in `template/`

This repository's own Docs site migrated from Zensical (`docs/src/`, `zensical.toml`) to Starlight (`docs/content/docs/`, `astro.config.mjs`, `tsconfig.json`) to match the template default from ADR 0004. We kept Zensical as an alternative under `template/` (`q002_docs_engine=zensical`) so existing generated projects can update without breaking changes.

Both root and `template/bunfig.toml` ignore `**/*.mdx` because `bun fmt` collapses bullet lists inside `<TabItem>` blocks without blank lines, while Astro 7.5.5's `satteri` processor panics or drops sibling tabs when `<TabItem>` tags are indented with blank lines.
