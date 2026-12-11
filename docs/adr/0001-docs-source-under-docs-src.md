# Docs source lives under `docs/src`

Zensical's default `docs_dir` is `docs`, but this repository already uses `docs/` for non-site material (agent notes, ADRs, and similar). We set Zensical `docs_dir` to `docs/src` in both the root site and the Copier Docs stack so the Docs site does not ingest those trees, and we align CI path filters to `docs/src/**`.
