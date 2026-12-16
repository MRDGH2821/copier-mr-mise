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

The [Docs site](https://mrdgh2821.github.io/copier-mr-mise/) lists every Copier question, including the optional stacks. This page does not repeat that list.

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

The `mr-hk-hooks` modules and generated `hk` configuration use `hk:/git/` imports and builtins that require hk 2.17.0 or later.
For direct Pkl evaluation, register the `hk read` external module reader.
Generated projects must keep using a matching hk release and tagged `copier-mr-mise` ref.

## License

[MIT](./LICENCE.txt)
