# Test and Sync Template Changes

If you are contributing to `copier-mr-mise` itself, changes to shared tooling must stay aligned between the repository root and `template/`.

For full contributor setup, branch naming rules, and issue reporting guidelines, see [CONTRIBUTING.md](https://github.com/MRDGH2821/copier-mr-mise/blob/main/CONTRIBUTING.md).

## Compare Root and `template/` Files

Run the template diff task from the repository root:

```sh
mise run diff:template
```

This lists files unique to either tree and matching files that differ (excluding `.git`, dependencies, worktrees, and local caches). Like `diff`, it exits with status `1` when differences exist.

In Zed, you can also run the **diff: active file with template** task to open the active file and its `template/` (or `.jinja`) counterpart side by side in Meld.

## Render Test Copies

Validate Jinja syntax and conditional exclusions by rendering into temporary directories outside the repository:

<!-- jscpd:ignore-start -->

```sh
mise exec -- uvx --from copier copier copy --defaults --skip-tasks --vcs-ref=HEAD \
  --data project_name=TemplateCheck --data ci=github \
  --data use_ai=true --data use_taste_skill=true \
  . ../copier-template-check-github
```

<!-- jscpd:ignore-end -->

Repeat with the affected combinations of `ci`, `use_docs`, `use_python`, `use_rust`, `use_typst`, `use_ai`, `use_taste_skill`, and `use_orca`.

## Run Repository Checks

Before committing, run the full check suite:

```sh
mise run check
```

This regenerates and verifies `src/hk-hooks/MrHkHooks.pkl`, runs `hk test`, checks all files with `hk check --all`, and validates commit history with `cog check`.
