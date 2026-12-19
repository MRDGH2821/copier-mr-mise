# Jinja whitespace control research

Date: 2026-12-19

## Question

Can Jinja templates remove blank lines produced by block tags so block tags can
sit on their own lines instead of sharing a line with YAML content?

Context: template/.config/capa/config.yaml.jinja uses inline tags such as
{% if q007_build_cli %} - alwaysApply: true on line 94.

## Answer

Yes. Jinja supports both environment-level whitespace handling and per-tag
whitespace control. This repository's copier.yml already enables the relevant
environment options under _envops. Relevant configuration in copier.yml:

    _envops:
      keep_trailing_newline: true
      lstrip_blocks: true
      trim_blocks: true

- trim_blocks: true removes the first newline after a block tag such as
  {% if %} or {% endif %}. Variable tags like {{ value }} are unaffected.
- lstrip_blocks: true removes spaces and tabs before a block tag when the tag
  starts a line, allowing indented block tags.
- keep_trailing_newline: true preserves the final newline.

With trim_blocks and lstrip_blocks enabled, a block tag that occupies its own
line renders without leaving a blank line:

    type: local
    {% if q007_build_cli %}
      - alwaysApply: true
        ...
    {% endif %}
    servers:

This renders as the contiguous sequence of YAML lines with no blank lines from
the if or endif tags.

## Explicit per-tag markers

Jinja also provides explicit whitespace-control markers for individual tags:

- {%- if x -%} strips whitespace and newlines immediately before and after the
  tag. The minus sign must be adjacent to the delimiter.
- {% if x -%} strips whitespace after the tag.
- {%+ if x %} disables lstrip_blocks for that tag and preserves leading
  indentation.
- {% if x +%} disables trim_blocks for that tag and preserves the newline after
  the tag.

The prototype showed that explicit -%} markers are not appropriate for this
template when tags precede indented YAML lines: -%} strips all whitespace after
the tag, including the newline and the following indentation. For example:

    {% if q010_use_taste_skill -%}
        - id: ui-design

renders the list item without its leading spaces, as:

    - id: ui-design

Leading {%- has the inverse risk of stripping the previous output line's newline.
There is no separate global Jinja setting that removes every blank line in
rendered output. trim_blocks and lstrip_blocks already control block-tag
newlines, and the explicit markers override them per tag.

## Copier configuration

Copier exposes Jinja environment options through _envops and passes them to the
Jinja environment. The relevant options in this repository are already set in
copier.yml.

## Implication for the template

Block tags in template/.config/capa/config.yaml.jinja can be placed on their own
lines without inline cramming. The prototype rendered both styles across all 24
combinations and confirmed byte-identical output with zero blank lines for the
own-line variant. The explicit -%} variant differed in all 24 combinations by
stripping indentation after tags.

## Sources

- Jinja template designer documentation: <https://jinja.palletsprojects.com/en/stable/templates/>
- Jinja API documentation: <https://jinja.palletsprojects.com/en/stable/api/>
- Copier template configuration documentation: <https://copier.readthedocs.io/en/stable/configuring/>
