# Create Your First Project

In this tutorial, you will scaffold a new repository from `copier-mr-mise`, initialize its `mise` tools and `hk` Git hooks, and make a verified first commit.

## Prerequisites

- [mise](https://mise.jdx.dev/getting-started.html) installed and available on your `PATH`.
- Git configured with your name and email.

## 1. Scaffold the repository

Run Copier through `mise exec` so you do not need to install Copier globally:

```sh
mise exec copier -- copier copy gh:MRDGH2821/copier-mr-mise my-project
```

Copier will prompt you for:

1. **`project_name`** — Your project's display name (must start with a letter and contain only letters, digits, spaces, dots, hyphens, or underscores).
2. **`ci`** — Your CI provider (`github`, `gitlab`, or `forgejo`).
3. **Optional stacks** — Whether to include `use_ai`, `use_docs`, `use_orca`, `use_python`, `use_rust`, and `use_typst` (and `use_taste_skill` if `use_ai` is enabled).

> **Post-copy tasks:** Copier asks for confirmation before running `_tasks` from `copier.yml`. During `copy`, it checks that `mise` is installed, generates a license with `lic`, and writes a localized `mise` install script when `ci` is not `github`.

## 2. Replace `__FILL_ME_IN__` placeholders

Before running checks or committing, replace every `__FILL_ME_IN__` placeholder in the generated files. The `check-placeholders` step in `hk` fails if any `FILL_ME_IN` marker remains.

| File                 | Fields to configure                                      |
| :------------------- | :------------------------------------------------------- |
| `.config/cliff.toml` | `owner`, `repo`, and the `$REPO` replacement pattern     |
| `cog.toml`           | `remote` under `[changelog]` (for example, `github.com`) |
| `zensical.toml`      | `site_url` (only present when `use_docs=true`)           |

## 3. Initialize Git and trust `mise`

Enter the generated directory, initialize Git if you have not already, and inspect `.config/mise/config.toml` before trusting it:

```sh
cd my-project
git init
mise trust
mise install
```

Running `mise install` downloads the pinned tools and triggers the `postinstall` hook (`hk install --mise`), which wires up Git hooks for the repository.

## 4. Run the initial checks

Verify that your hooks and tooling are working across the scaffolded files:

```sh
mise exec hk -- hk check --all
```

## 5. Make your first commit

Stage your files and commit using [Conventional Commits](https://www.conventionalcommits.org/) format (enforced by the `commit-msg` hook):

```sh
git add .
git commit -m "chore: initial scaffold from copier-mr-mise"
```

> **Shared branch protection:** The `pre-commit` and `pre-push` hooks include `no-commit-to-branch`. If you are committing on a shared branch such as `main`, create a feature branch first (for example, `git checkout -b feat/initial-setup`).

## Next Steps

- Learn how to [Enable or Toggle Optional Stacks](../how-to/enable-optional-stacks.md) on an existing project.
- Browse the [Copier Options & Tasks Reference](../reference/copier-options.md) for every flag and default.
