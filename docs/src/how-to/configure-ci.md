# Configure CI

`copier-mr-mise` supports three CI providers (`github`, `gitlab`, and `forgejo`) and includes optional Docs site workflows.

## Choose a CI Provider

Pass `-d ci=<provider>` when copying or updating:

=== "GitHub (`github`)"

    - Keeps `.github/` workflows (including `docs.yml` when `use_docs=true`) and `.config/mise/conf.d/github.toml`.
    - Excludes `.gitlab/`, `.gitlab-ci.yml`, and `.forgejo/`.

=== "GitLab (`gitlab`)"

    - Keeps `.gitlab/`, `.gitlab-ci.yml`, and `.config/mise/conf.d/gitlab.toml`.
    - Generates a localized `mise` install script during `copier copy`.

=== "Forgejo (`forgejo`)"

    - Keeps `.forgejo/`, `.lycheeignore`, and `.config/mise/conf.d/forgejo.toml`.
    - Generates a localized `mise` install script during `copier copy`.

## Publish the Docs Site (GitHub Pages)

When `use_docs=true` and `ci=github`, `.github/workflows/docs.yml` builds the site with:

```sh
mise exec pypi:zensical -- zensical build --clean --strict
```

To enable deployment:

1. In your GitHub repository settings, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `main` or `master` (or trigger the **Docs** workflow manually via `workflow_dispatch`).

Pull requests targeting `main`, `master`, or `dev` run the strict build check without deploying.
