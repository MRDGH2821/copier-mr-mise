# No mise lockfile in the Copier template

The template repository root commits `mise.lock` and `pypi:zensical` lock sidecars for reproducible installs. Generated projects do not ship those lock artifacts: template docs CI installs with unlocked mise (same pattern as `mise-check`), and consumers create their own lock locally when they want one. That keeps the template free of stale pinned graphs while the root repo stays locked for itself.
