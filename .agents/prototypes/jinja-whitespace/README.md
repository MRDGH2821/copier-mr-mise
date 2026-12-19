# PROTOTYPE - Jinja whitespace control

Throwaway prototype answering whether block tags can sit on their own lines in
template/.config/capa/config.yaml.jinja without adding blank lines after rendering.

Run it with:

    bun .agents/prototypes/jinja-whitespace/prototype.ts

Then double-click index.html or open it in a browser. The script renders the current
inline template, a copy with each block tag on its own line, and a copy using explicit
-%} whitespace-control markers across all 24 combinations of q000_ci, q001_use_docs,
q007_build_cli, and q010_use_taste_skill.

baseline-inline.config.yaml.jinja is the pre-change inline template snapshot used
as the comparison baseline.

Prototype only; delete after review.

Finding: own-line block tags render byte-identical to the current inline template
across all 24 combinations with zero blank lines. Explicit -%} markers strip the
indentation of following lines, so the existing trim_blocks/lstrip_blocks settings
are the correct approach.
