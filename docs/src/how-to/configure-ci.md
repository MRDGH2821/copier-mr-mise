# Configure CI

`copier-mr-mise` keeps one CI tree for the CI provider you choose. The CI provider is the Copier answer `q000_ci`: `github`, `gitlab`, or `forgejo`.

Pass `-d q000_ci=<provider>` when you copy or update the template. Pass `-d q001_use_docs=true` and `-d q002_docs_engine=starlight` (default) or `zensical` when you want the Docs stack.

The Docs stack is the selected Docs engine's dependencies and config, the Docs
source, and the docs workflow for that CI provider. Starlight keeps its Docs
source under `docs/content/docs/` with Astro configuration at the repository
root; Zensical keeps its Docs source under `docs/src/`. `q001_use_docs` includes
or excludes the bundle, and `q002_docs_engine` chooses the engine.
`q010_use_ai` does not add or remove CI workflow files.

To change `q001_use_docs` or `q002_docs_engine` on a project you already copied, follow [Enable or Toggle Optional Stacks](enable-optional-stacks.md). Existing Zensical projects should answer `q002_docs_engine=zensical` on `copier update`.

## Choose a CI Provider

=== "GitHub (`github`)"

    - Keeps `.github/` and `.config/mise/conf.d/github.toml`.
    - Excludes `.gitlab/`, `.gitlab-ci.yml`, `.forgejo/`, and `.lycheeignore`.
    - Copies these workflows:
        - `.github/workflows/mise-check.yml`
        - `.github/workflows/mega-linter.yml`
        - `.github/workflows/copier-template-update.yml`
        - `.github/workflows/starlight-docs.yml` or `.github/workflows/zensical-docs.yml` (per `q002_docs_engine`) only when `q001_use_docs` is true
        - `.github/workflows/cargo-tests.yml`, `.github/workflows/rust-cli-build.yml`, `.github/workflows/rust-cli-release.yml`, and `.github/workflows/rust-cli-snapshot.yml` only when `q007_build_cli` and `q005_use_rust` are true

=== "GitLab (`gitlab`)"

    - Keeps `.gitlab/`, `.gitlab-ci.yml`, and `.config/mise/conf.d/gitlab.toml`.
    - Excludes `.github/`, `.forgejo/`, and `.lycheeignore`.
    - `.gitlab-ci.yml` includes `.gitlab/workflows/*.yml`.
    - Copies these workflows:
        - `.gitlab/workflows/mise-check.yml`
        - `.gitlab/workflows/megalinter.yml`
        - `.gitlab/workflows/copier-template-update.yml`
        - `.gitlab/workflows/starlight-docs.yml` or `.gitlab/workflows/zensical-docs.yml` (per `q002_docs_engine`) only when `q001_use_docs` is true
        - `.gitlab/workflows/rust-cli-release.yml` only when `q007_build_cli` and `q005_use_rust` are true
    - Runs `mise generate install-script --localize --write` on copy and update. Jobs that run mise call `./bin/mise`.

=== "Forgejo (`forgejo`)"

    - Keeps `.forgejo/`, `.lycheeignore`, and `.config/mise/conf.d/forgejo.toml`.
    - Excludes `.github/`, `.gitlab/`, and `.gitlab-ci.yml`.
    - Copies these workflows:
        - `.forgejo/workflows/mise-check.yml`
        - `.forgejo/workflows/mega-linter.yml`
        - `.forgejo/workflows/copier-template-update.yml`
        - `.forgejo/workflows/starlight-docs.yml` or `.forgejo/workflows/zensical-docs.yml` (per `q002_docs_engine`) only when `q001_use_docs` is true
        - `.forgejo/workflows/rust-cli-build.yml`, `.forgejo/workflows/rust-cli-release.yml`, and `.forgejo/workflows/rust-cli-snapshot.yml` only when `q007_build_cli` and `q005_use_rust` are true
    - Runs `mise generate install-script --localize --write` on copy and update.

## Scaffolded Workflows

=== "GitHub (`github`)"

    **Mise Check** (`.github/workflows/mise-check.yml`)

    - Job `mise-check`, display name `Mise Check`.
    - Runs on a pull request to `main`, `master`, or `dev`, and on every push.
    - Checks out the repository, runs `jdx/mise-action`, then runs `mise run prepare-ci` and `mise run check`.
    - The job sets `contents: read`.

    **MegaLinter** (`.github/workflows/mega-linter.yml`)

    - Job `megalinter`, display name `MegaLinter`.
    - Runs on a pull request to `main` or `master`, and on every push.
    - `APPLY_FIXES` is `all`, `APPLY_FIXES_EVENT` is `pull_request`, and `APPLY_FIXES_MODE` is `pull_request`.
    - On a pull request from the same repository, the job can open a pull request titled `chore(megalinter): apply linters automatic fixes`.
    - The checkout step uses `secrets.PAT` when that secret exists, and `secrets.GITHUB_TOKEN` when it does not. The workflow comments say not to define `secrets.PAT` unless you accept the trade-off they describe.
    - The job sets `contents: write`, `issues: write`, and `pull-requests: write`.

    **Docs** (`.github/workflows/<engine>-docs.yml`, where `<engine>` is `starlight` or `zensical`)

    - Present only when `q001_use_docs` is true; the file matches `q002_docs_engine`. Setup is in [Publish the Docs Site](#publish-the-docs-site).

    **Copier Template Update** (`.github/workflows/copier-template-update.yml`)

    - Jobs `preview` (`Preview Copier update`) and `issue` (`Open or refresh update issue`).
    - Setup is in [Check for Copier Template Updates](#check-for-copier-template-updates).

    **Rust CLI Release** (`.github/workflows/rust-cli-release.yml`), **Rust CLI Snapshot** (`.github/workflows/rust-cli-snapshot.yml`), and **`rust-cli-build.yml`**

    - All three are present only when `q007_build_cli` and `q005_use_rust` are true.
    - **`rust-cli-build.yml`** (`on: workflow_call`) derives the build matrix dynamically from `.anodizer.yaml` (`partial: { by: target }`) via a `plan` job on `ubuntu-latest` (`anodizer-action` with `install-only: true`, exporting `split-matrix`), then fans out `build` (`Build (<target>)`) on `${{ matrix.os }}` with a boolean `snapshot` input (default `false`) plus optional secret `token`.
      When `snapshot` is `false`, it passes `GITHUB_TOKEN`, runs `anodizer release --split --targets ${{ matrix.target }}`, and uploads `anodizer-dist-${{ matrix.target }}`; when `snapshot` is `true`, it runs `--snapshot` without a token or artifact upload.
    - **Rust CLI Release** triggers exclusively on `push.tags: [v*]` with no path filter (`cancel-in-progress: false`), calls `./.github/workflows/rust-cli-build.yml` with `snapshot: false`, and runs `release` (`anodizer release --merge`), `packslip` (`Sign packslip`), and `publish-packslip` (`Upload packslip`).
    - **Rust CLI Snapshot** triggers on `pull_request` and `push` to `main`, `master`, or `dev` only when one of `.anodizer.yaml`, `.cargo/**`, `.config/mise/conf.d/rust.toml`, `.github/workflows/rust-cli-build.yml`, `.github/workflows/rust-cli-snapshot.yml`, `Cargo.lock`, `Cargo.toml`, `benches/**`, `build.rs`, `examples/**`, or `src/**` changes,
      and calls `./.github/workflows/rust-cli-build.yml` with `snapshot: true`.

    **Cargo Multiplatform Test** (`.github/workflows/cargo-tests.yml`)

    - Present only when `q007_build_cli` and `q005_use_rust` are true. Workflow name `Cargo Multiplatform Test`; runs on `pull_request` and `push` to `main`, `master`, or `dev` only when one of `.cargo/**`, `.github/workflows/cargo-tests.yml`, `Cargo.lock`, `Cargo.toml`, `benches/**`, `build.rs`, `examples/**`, `src/**`, or `tests/**` changes
      (`.config/mise/conf.d/rust.toml` is omitted because it uses the runner's preinstalled stable Rust).
    - Job `cargo-test` (`Test (<os>)`) runs `cargo test --locked` on macOS, Ubuntu, and Windows.

=== "GitLab (`gitlab`)"

    `.gitlab-ci.yml` includes every file in `.gitlab/workflows/`. Jobs with no `rules` use GitLab's default: branch pipelines and tag pipelines, including a scheduled pipeline whose target is a branch. Those jobs do not run in merge request pipelines.

    **`detect-arch`** (`.gitlab/workflows/mise-check.yml`)

    - Writes `MISE_ARCH` to `arch.env` and publishes that file as a dotenv report.
    - Uses the `jdxcode/mise` image pinned in the job.
    - `mise-check` needs this artifact. `docs-build` needs it when `q001_use_docs` is true.

    **`mise-check`** (`.gitlab/workflows/mise-check.yml`)

    - No `rules` key, so it follows the default above.
    - Installs packages used by the job, then runs `./bin/mise install`, `./bin/mise run prepare`, and `./bin/mise run check`.

    **`mega-linter`** (`.gitlab/workflows/megalinter.yml`)

    - No `rules` key, so it follows the default above.
    - Runs the `ghcr.io/oxsecurity/megalinter:v10.2.0` image pinned in the job.
    - Stores `megalinter-reports` as artifacts for one week.

    **`docs-build` and `pages`** (`.gitlab/workflows/<engine>-docs.yml`)

    - Present only when `q001_use_docs` is true; the file matches `q002_docs_engine`. Setup is in [Publish the Docs Site](#publish-the-docs-site).

    **`copier-template-version`** (`.gitlab/workflows/copier-template-update.yml`)

    - Stage `.pre`.
    - Runs only when `CI_PIPELINE_SOURCE` is `schedule`. Every other pipeline skips it with `when: never`.
    - Setup is in [Check for Copier Template Updates](#check-for-copier-template-updates).

    **`rust-cli-release`** (`.gitlab/workflows/rust-cli-release.yml`)

    - Present only when `q007_build_cli` and `q005_use_rust` are true. Stage `deploy`; needs `detect-arch`; stays single-job and runs only for `v*` tag pipelines (`CI_COMMIT_TAG =~ /^v/`).
    - Runs `./bin/mise install`, `./bin/mise exec -- anodizer release --clean`, creates the packslip bundle, and uploads `packslip/packslip.sigstore.json` with `glab release upload`.

=== "Forgejo (`forgejo`)"

    <!-- jscpd:ignore-start -->

    **Mise Check** (`.forgejo/workflows/mise-check.yml`)

    - Job `mise-check`, display name `Mise Check`.
    - Runs on a pull request to `main`, `master`, or `dev`, and on every push.
    - Checks out the repository, runs `jdx/mise-action`, then runs `mise run prepare-ci` and `mise run check`.
    - The job sets `contents: read`.

    **MegaLinter** (`.forgejo/workflows/mega-linter.yml`)

    - Job `megalinter`, display name `MegaLinter`.
    - Runs on a pull request to `main` or `master`, and on every push.
    - `APPLY_FIXES` is `all`, `APPLY_FIXES_EVENT` is `pull_request`, and `APPLY_FIXES_MODE` is `pull_request`.
    - On a pull request from the same repository, the job can push a branch named `megalinter/fixes/` plus the pull request number, and open or refresh a pull request titled `chore(megalinter): apply linters automatic fixes`.
    - That step uses `forgejo.token`. The workflow does not read a personal access token secret for this.

    **Docs** (`.forgejo/workflows/<engine>-docs.yml`)

    - Present only when `q001_use_docs` is true; the file matches `q002_docs_engine`. Setup is in [Publish the Docs Site](#publish-the-docs-site).

    **Copier Template Update** (`.forgejo/workflows/copier-template-update.yml`)

    - Jobs `preview` (`Preview Copier update`) and `issue` (`Open or refresh update issue`).
    - Setup is in [Check for Copier Template Updates](#check-for-copier-template-updates).

    **Rust CLI Release** (`.forgejo/workflows/rust-cli-release.yml`), **Rust CLI Snapshot** (`.forgejo/workflows/rust-cli-snapshot.yml`), and **`rust-cli-build.yml`**

    - All three are present only when `q007_build_cli` and `q005_use_rust` are true. Local reusable workflows (`./.forgejo/workflows/rust-cli-build.yml`) require **Forgejo v15.0+**.
    - **`rust-cli-build.yml`** (`on: workflow_call`) derives the per-target build matrix dynamically via a `plan` job on `ubuntu-latest` (`partial: { by: target }`, `anodizer-action` `install-only: true`) and runs `build` (`Build (<target>)`) on `${{ matrix.os }}` with `--split --targets ${{ matrix.target }}` (plus `--snapshot` when `snapshot` is `true`);
      your Forgejo instance must provide runners matching the runner labels emitted by `anodizer targets --json` (such as `macos-latest` and `windows-latest`).
    - **Rust CLI Release** triggers exclusively on `push.tags: [v*]` with no path filter, calls `./.forgejo/workflows/rust-cli-build.yml` with `snapshot: false` and `token: forge.token`, downloads shards via `actions/download-artifact` (`pattern: anodizer-dist-*`, `merge-multiple: true`, `path: dist`), and runs job `release` (`Release`, `anodizer release --merge`, no `packslip` job).
    - **Rust CLI Snapshot** triggers on `pull_request` and `push` to `main`, `master`, or `dev` only when one of `.anodizer.yaml`, `.cargo/**`, `.config/mise/conf.d/rust.toml`, `.forgejo/workflows/rust-cli-build.yml`, `.forgejo/workflows/rust-cli-snapshot.yml`, `Cargo.lock`, `Cargo.toml`, `benches/**`, `build.rs`, `examples/**`, or `src/**` changes,
      and calls `./.forgejo/workflows/rust-cli-build.yml` with `snapshot: true`.

    <!-- jscpd:ignore-end -->

## Publish the Docs Site

Copier copies one Docs workflow only when `q001_use_docs` is true. The file is named `<engine>-docs.yml` for the selected `q002_docs_engine`. Starlight writes the site to `dist`; Zensical writes it to `site`.

=== "GitHub (`github`)"

    Workflow name `Docs`, file `.github/workflows/starlight-docs.yml` or `.github/workflows/zensical-docs.yml`.

    1. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
    2. Push to `main` or `master`, or run the workflow with `workflow_dispatch`. The upload and deploy steps run only for `refs/heads/main` or `refs/heads/master`.

    The Starlight workflow (`.github/workflows/starlight-docs.yml`) has these path filters for `pull_request` and `push`:

    - `.github/workflows/starlight-docs.yml`
    - `astro.config.mjs`
    - `bun.lock`
    - `docs/assets/**`
    - `docs/content/**`
    - `docs/content.config.ts`
    - `docs/public/**`
    - `package.json`
    - `tsconfig.json`

    Its `build` job checks out the repository and uses `withastro/action` with `build-cmd: bun run docs:build`; commit `bun.lock` before relying on it. Its `deploy` job uses `actions/deploy-pages` with the same ref condition, environment `github-pages`, and `id-token`/`pages` permissions.

    The Zensical workflow (`.github/workflows/zensical-docs.yml`) has these path filters: `.github/workflows/zensical-docs.yml`, `docs/src/**`, and `zensical.toml`. Its `build` job runs `jdx/mise-action` and:

    ```sh
    mise exec pypi:zensical -- zensical build --clean --strict
    ```

    It uploads `site` with `actions/upload-pages-artifact` outside pull requests, and its `deploy` job uses `actions/configure-pages` and `actions/deploy-pages`.

    Pull requests run when the target branch is `main`, `master`, or `dev`. Pushes run only for `main` and `master`. A pull request that touches a workflow's paths runs the build and does not deploy. Both workflows set `contents: read` on build and `id-token: write` and `pages: write` on deploy.

=== "GitLab (`gitlab`)"

    Files `.gitlab/workflows/starlight-docs.yml` and `.gitlab/workflows/zensical-docs.yml` are included by `.gitlab-ci.yml`; only the selected engine's file is present. Each `docs-build` job (stage `build`) needs `detect-arch` and runs when either rule matches:

    - The pipeline is a merge request (`CI_PIPELINE_SOURCE` is `merge_request_event`) and one of the paths below changed.
    - `CI_COMMIT_BRANCH` is `CI_DEFAULT_BRANCH` and one of the paths below changed.

    Starlight paths: `.gitlab/workflows/starlight-docs.yml`, `astro.config.mjs`,
    `bun.lock`, `docs/assets/**/*`, `docs/content/**/*`,
    `docs/content.config.ts`, `docs/public/**/*`, `package.json`,
    `tsconfig.json`. Its script runs
    `./bin/mise install`, `./bin/mise run prepare-ci`, and
    `./bin/mise exec -- bun run docs:build`, stores `dist/` for one week, and
    its `pages` job runs `test -d dist` with `pages.publish: dist`.

    Zensical paths: `.gitlab/workflows/zensical-docs.yml`, `docs/src/**/*`, `zensical.toml`. Its script runs `./bin/mise install` and:

    ```sh
    ./bin/mise exec pypi:zensical -- zensical build --clean --strict
    ```

    It stores `site/` for one week, and its `pages` job runs `test -d site` with `pages.publish: site`. The `pages` job needs `docs-build` and runs only on the default-branch rule, so a merge request builds the Docs site and does not publish it.

=== "Forgejo (`forgejo`)"

    Workflow name `Docs`, file `.forgejo/workflows/starlight-docs.yml` or `.forgejo/workflows/zensical-docs.yml`. Job `docs`, display name `Build and publish docs`.

    The files do not declare `workflow_dispatch`. A push to `main` or `master`,
    or a pull request to `main`, `master`, or `dev`, runs the workflow when one
    of these paths changes. Starlight paths:
    `.forgejo/workflows/starlight-docs.yml`, `astro.config.mjs`, `bun.lock`,
    `docs/assets/**`, `docs/content/**`, `docs/content.config.ts`,
    `docs/public/**`, `package.json`, `tsconfig.json`. Zensical paths:
    `.forgejo/workflows/zensical-docs.yml`, `docs/src/**`, `zensical.toml`.

    The Starlight job runs `mise run prepare-ci` and `mise exec -- bun run docs:build` and publishes `dist/`. The Zensical job runs:

    ```sh
    mise exec pypi:zensical -- zensical build --clean --strict
    ```

    and publishes `site/`. Publishing uses `https://codeberg.org/git-pages/action` only when the event is `push` and `forge.ref` is `refs/heads/main` or `refs/heads/master`; a pull request runs the build and skips publish. You do not add a secret: `token` is `forge.token`.

    The site URL depends on the repository name:

    - When `forgejo.event.repository.name` is `pages`, `site` is `https://OWNER.codeberg.page/` with `OWNER` taken from `forge.repository_owner`. That is the root URL.
    - When the repository name is anything else, `site` is `https://OWNER.codeberg.page/REPOSITORY/` with `REPOSITORY` taken from `forgejo.event.repository.name`. That is the subpath URL.

    The workflow hard-codes the `codeberg.page` host. A Forgejo host other than Codeberg still receives these Codeberg Pages URLs.

## Check for Copier Template Updates

GitHub and Forgejo open or refresh an issue when a template update would change the project. GitLab does not. GitLab fails a scheduled job until you run `copier update` yourself. GitLab also cannot store the cron in `.gitlab-ci.yml`, so you create the schedule in the project.

=== "GitHub (`github`)"

    File `.github/workflows/copier-template-update.yml`, workflow name `Copier Template Update`.

    Triggers:

    - `schedule` with cron `0 9 * * 1` (Monday at 09:00 UTC).
    - `workflow_dispatch`.

    GitHub runs `schedule` only when this file is on the default branch, and the run uses that branch. The cron is UTC. See [Events that trigger workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).

    Job `preview` runs `copier update --defaults --skip-tasks --trust` in a detached worktree. If the worktree still matches the commit, the workflow stops. If it does not, the job uploads `copier-preview.md`.

    Job `issue` runs only when that preview found changes. It uses `github.token` and sets `contents: read` and `issues: write`. The workflow does not read a personal access token.

    The job opens an issue, or edits the open issue, whose title is `Copier template update available`. The body includes the changed-file summary and the diff. A diff larger than 45000 bytes is truncated. The script marks that cutoff as 45 KB.

=== "GitLab (`gitlab`)"

    Create the schedule before the weekly check can run.

    1. In the GitLab project, open **Build > Pipeline schedules**. See [Scheduled pipelines](https://docs.gitlab.com/ci/pipelines/schedules/).
    2. Create a schedule with cron interval `0 9 * * 1` and timezone `UTC`. That is Monday at 09:00 UTC.
    3. Set the target ref to the branch you want checked. Use the default branch unless you mean to check another ref.
    4. Do not add a CI/CD variable. The job rule matches every scheduled pipeline.

    File `.gitlab/workflows/copier-template-update.yml` defines job `copier-template-version` in stage `.pre`. Its rules are:

    ```yaml
    rules:
      - if: $CI_PIPELINE_SOURCE == "schedule"
      - when: never
    ```

    On a scheduled pipeline the job runs `copier update --defaults --skip-tasks --trust`, then compares `_commit` in `.copier-answers.yml` before and after that command.

    - If either value is empty, the job fails with `ERROR: Could not read _commit from .copier-answers.yml.`
    - If the values differ, the job fails with `ERROR: Copier template is outdated` and tells you to run `copier update`.
    - If the values match, the job prints a line that starts with `Copier template is current`.

    The job does not open an issue. A scheduled pipeline still runs jobs that have no `rules`, including `detect-arch`, `mise-check`, and `mega-linter`.

=== "Forgejo (`forgejo`)"

    File `.forgejo/workflows/copier-template-update.yml`, workflow name `Copier Template Update`.

    Triggers:

    - `schedule` with cron `0 9 * * 1` (Monday at 09:00 UTC).
    - `workflow_dispatch`.

    Forgejo runs `schedule` only when this file is on the default branch. Schedules on other branches are ignored. The cron is UTC.

    Job `preview` runs `copier update --defaults --skip-tasks --trust` in a detached worktree. If the worktree still matches the commit, the workflow stops. If it does not, the job uploads `copier-preview.md`.

    Job `issue` runs only when that preview found changes. It authenticates the Forgejo CLI with `forgejo.token`. The workflow does not read a personal access token secret.

    The job opens an issue, or edits the open issue, whose title is `Copier template update available`. The body includes the changed-file summary and the diff. A diff larger than 45000 bytes is truncated. The script marks that cutoff as 45 KB.
