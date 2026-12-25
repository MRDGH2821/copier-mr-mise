# No mise lockfile in the Copier template

The template repository root commits `mise.lock` and `pypi:zensical` lock
sidecars for reproducible installs. Generated projects do not ship those lock
artifacts: Zensical docs CI and GitLab/Forgejo Starlight docs CI install with
unlocked mise (same pattern as `mise-check`), Starlight's GitHub docs workflow
uses `withastro/action` with unlocked Bun dependencies, and consumers create
their own lock locally when they want one. That keeps the template free of stale
pinned graphs while the root repo stays locked for itself.
