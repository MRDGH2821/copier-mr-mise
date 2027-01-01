---
description: Scaffold a repository from copier-mr-mise, install its mise tools,
  and make a first commit accepted by the Git hooks.
slug: 0.44.0/tutorials/first-project
title: Create Your First Project
---

This tutorial scaffolds a repository from `copier-mr-mise`, installs its mise tools, and makes a first commit that the Git hooks accept.

## Prerequisites

- [mise](https://mise.jdx.dev/getting-started.html) is installed and is on your `PATH`.
- Network access is available on copy: Copier runs `mise exec --no-deps pypi:lic-cli -- lic` to generate the license.
- Git has your name and email.

## 1. Scaffold the repository

Run Copier through `mise exec` so you do not install Copier globally:

```sh
mise exec copier -- copier copy gh:MRDGH2821/copier-mr-mise my-project
```

Copier asks these questions, in this order:

1. `q000_ci`: your CI provider (`github`, `gitlab`, or `forgejo`). The default is `github`.
2. `q000_project_name`: the display name. It must start with a letter. It can contain letters, digits, spaces, dots, hyphens, or underscores.
3. `q001_use_docs` and `q004_use_typst`. Each default is `false`.
4. `q002_docs_engine`, only when `q001_use_docs` is `true`. The default is `starlight`; choose `zensical` for a Zensical Docs site.
5. `q005_use_python` and `q005_use_rust`. Each default is `false`.
6. `q007_build_cli`, only when `q005_use_rust` is `true`. The default is `false`.
7. `q010_use_ai` and `q010_use_orca`. Each default is `false`.
8. `q010_use_taste_skill`, only when `q010_use_ai` is `true`. The default is `false`.

On a copy, Copier then runs these tasks:

1. It prints whether `mise` is on your `PATH`.
2. It runs `mise exec --no-deps pypi:lic-cli -- lic` to generate the license.

When the CI provider is not GitHub, Copier runs `mise generate install-script --localize --write`. That task is not limited to the copy operation.

## 2. Replace placeholder markers

Replace every leftover marker before you run hk or commit.

The `check-placeholders` step searches files for `<placeholder>`, `CHANGEME`, `FILL_ME_IN`, or `NOCOMMIT`. A match prints the file and the line. The step then fails.

`.config/cliff.toml` has the marker in all three git-cliff remote blocks, and in the `$REPO` postprocessor:

| Location          | Fields                            |
| :---------------- | :-------------------------------- |
| `[remote.gitea]`  | `owner` and `repo`                |
| `[remote.github]` | `owner` and `repo`                |
| `[remote.gitlab]` | `owner` and `repo`                |
| `postprocessors`  | `replace` for the pattern `$REPO` |

Set each `owner` and `repo` to the account and repository name on that Git host. Set the `$REPO` replacement to the repository URL.

These files use the same marker:

| File               | Field                                                                           |
| :----------------- | :------------------------------------------------------------------------------ |
| `cog.toml`         | `remote` under `[changelog]` (for example, `github.com`)                        |
| `astro.config.mjs` | `site`, only when `q001_use_docs` is `true` and `q002_docs_engine=starlight`    |
| `zensical.toml`    | `site_url`, only when `q001_use_docs` is `true` and `q002_docs_engine=zensical` |

If the step fails, replace the reported marker and run `hk check --all` again.

## 3. Initialize Git and trust mise

Enter the generated directory and inspect `.config/mise/config.toml` before you trust it:

```sh
cd my-project
git init
mise trust
mise install
mise run prepare
```

`mise install` downloads the pinned tools. The `postinstall` hook then runs `hk install --mise`, which installs the Git hooks.

`mise run prepare` runs `bun install` and generates `bun.lock`. Run it and commit `bun.lock` when the project has Bun dependencies (for example the Starlight Docs stack); CI's `mise run prepare-ci` runs `bun ci` from that lockfile.

## 4. Run hk on the scaffold

```sh
mise exec hk -- hk check --all
```

Fix any marker or spelling failure that this command reports before you commit. The next section covers those failures, and the protected-branch failure on commit.

## 5. Make your first commit

The `commit-msg` hook requires a [Conventional Commits](https://www.conventionalcommits.org/) message.

`git init` often creates `main` or `master`. Do not commit on those branches. Create a feature branch first:

```sh
git checkout -b feat/initial-setup
git add .
git commit -m "chore: initial scaffold from copier-mr-mise"
```

## When the first run fails

### Placeholder markers

`check-placeholders` is a repository step in `.config/hk.pkl`. `hk check --all` runs it across the scaffold.

The usual match is `__FILL_ME_IN__` in `.config/cliff.toml`. Replace the marker in `[remote.gitea]`, `[remote.github]`, and `[remote.gitlab]`, and replace the `$REPO` value. Then run `hk check --all` again.

### Protected branches

The `pre-commit` and `pre-push` hooks run `no-commit-to-branch`. That step runs `hk util no-commit-to-branch`.

`.config/hk.pkl` does not pass a branch list. The command then rejects `main` and `master`.

The failed hook does not create a commit. Your staged files stay staged. Create another branch and commit there:

```sh
git checkout -b feat/initial-setup
git commit -m "chore: initial scaffold from copier-mr-mise"
```

### Unknown project terms

The spelling step runs `cspell`. It uses the `words` array in `.config/cspell.json`.

When cspell reports a project term it does not know, add that term to `words`. The `cspell-sort` step orders the array on a later fix. Run `hk check --all` again.

The `commit-msg` hook also runs cspell on the commit message. Add the term to the same `words` array when the message is the text that failed.

## Next steps

- Learn how to [enable or toggle optional stacks](/copier-mr-mise/0.44.0/how-to/enable-optional-stacks/) on an existing project.
- Read the [Copier options reference](/copier-mr-mise/0.44.0/reference/copier-options/) for every question and default.
