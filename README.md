# copier-mr-mise

[![MegaLinter](https://github.com/MRDGH2821/copier-mr-mise/workflows/MegaLinter/badge.svg?branch=main)](https://github.com/MRDGH2821/copier-mr-mise/actions?query=workflow%3AMegaLinter+branch%3Amain)

[Copier](https://copier.readthedocs.io/en/stable/) template for my projects.

Read the full documentation on the [Docs site](https://mrdgh2821.github.io/copier-mr-mise/).

This template assumes that you have [mise](https://mise.jdx.dev/) installed already.

Install it before using

To use:

```sh
mise exec copier -- copier copy gh:MRDGH2821/copier-mr-mise "/path/to/folder"
```

To update:

```sh
mise exec copier -- copier update
```

Copier will warn you about scripts. Review them in [copier.yml](./copier.yml)

Copier asks whether to include Python and Ruff. The default is No (`false`); use
`-d use_python=true` to add the Python runtime, `ruff`, `ty`, and `uv` to mise
and run Ruff on Python files through hk.

Use `-d use_rust=true` to install Rust, Clippy, and rustfmt through mise, add
`Cargo.toml` and a starter library, and enable the Cargo checks in hk.
The Python option adds `pyproject.toml`. On release, `cog bump` updates the
enabled language manifests alongside `package.json`.

Use `-d use_typst=true` to install Typst, Tinymist, and Typstyle and enable Typst
linting and formatting through hk.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for setup, checks, and template validation.

Run `bun run sync:bun` to update both package engine versions from the root mise Bun pin.

To compare the repository root with the template, run:

```sh
mise run diff:template
```

The command lists files unique to either directory and matching files that differ, without showing their contents. It excludes the template directory itself, Git metadata, dependencies, worktrees, and local tool caches. Like `diff`, it exits with status 1 when differences are found.

In Zed, run **diff: active file with template** to open the active file's pair
in Meld. You can start from either side. Meld shows the repository file on the
left and the file from `template/` on the right. The task prefers the
`.jinja` counterpart when both template files exist.

The `mr-hk-hooks` package uses `hk:` imports and requires hk 2.15.0 or later.
For direct Pkl evaluation, register the `hk read` external module reader.
Generated projects must keep using the matching hk schema and package release.

## License

[MIT](./LICENCE.txt)
