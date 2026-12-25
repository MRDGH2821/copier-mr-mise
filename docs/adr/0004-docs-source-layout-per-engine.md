# Docs source layout is engine-specific

Zensical and Starlight need different source roots: Zensical keeps its docs
under `docs/src` (ADR 0001), while Starlight uses a root-config layout with
Astro configuration at the repository root and content, assets, and public files
under `docs/content/docs`, `docs/assets`, and `docs/public`. Generated projects
choose the engine with `q002_docs_engine` (`starlight` default, `zensical`
alternative) when `q001_use_docs` is enabled, so existing Zensical projects can
keep their layout during `copier update` while new projects use Starlight by
default.
