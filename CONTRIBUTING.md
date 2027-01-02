# Contributing

This repository is a Copier template. Files under `template/` become files in
new projects. Contributions can improve the template, shared tooling, or documentation.

## Report a bug or propose a change

Search the [issue tracker](https://github.com/MRDGH2821/copier-mr-mise/issues)
before opening an issue. Use the bug or feature request form.
For a substantial change, discuss the problem and approach in an issue first.

For a bug report, include:

- The steps to reproduce it, plus the expected and actual results.
- Whether it occurs during `copier copy`, `copier update`, or work in this repository.
- Your operating system, relevant tool versions, and the Copier answers that affect it.
- Relevant log output with credentials and personal data removed.

For a feature request, explain the problem, the proposed solution, and alternatives.
Describe how the change affects projects generated from this template.

## Prepare your contribution

Fork the repository and clone your fork, or use a branch if you have write access.
Keep the change focused. Follow the existing configuration and file style.

Prefer atomic commits: each commit should contain one logical change.
Include documentation changes when setup or behavior changes.

## Set up the development environment

Install [mise](https://mise.jdx.dev/getting-started.html) before you start.
Run these commands from the repository root:

```sh
mise trust
mise install
mise run prepare
```

Read `.config/mise/config.toml` and `.config/mise/conf.d/` before trusting
them. Installation runs the configured tool hooks.
The `prepare` task installs the package dependencies with Bun.
The tool installation also configures Git hooks with hk.

If `.config/capa/config.yaml` exists and you need the project skills or MCP
tools, run `mise run ai-setup`. Restart the agent session after installation.
If `AGENTS.md` exists, read it before using an AI agent on this project.

## Branch naming strategy

### For agents

When an AI agent creates a branch, it must use the following naming strategy:

`<human first name or username>/<work type>/<work name>`

For example:

- `john/feat/add-packages`
- `jane/fix/ui-bugs`
- `joy/refactor/payment`

`<human first name or username>` - will be derived from `git config user.name` or the author's first name. Ask the author for their first name if it's not available.
`<work type>` - the type of work being done (e.g., `feat`, `fix`, `refactor`). Should match commit types from conventional commits.
`<work name>` - the name of the work being done (e.g., `add-packages`, `ui-bugs`, `payment`)

### For humans

If you are one of the maintainers of this repo, ideally follow the same naming structure as stated in above section.
Shouldn't matter in long run.

If you are contributor, branch name wouldn't matter as it would be in your own fork. You are welcome to use same naming scheme as described above.

## Change the template safely

`copier.yml` defines the questions, exclusions, and copy or update tasks.
The `template/` directory contains the generated files.
Preserve Jinja expressions in filenames and files that end in `.jinja`.

When a tooling configuration exists at the root and under `template/`, update both.
The root configuration runs this repository. The template copy runs generated projects.
Keep common contribution policies aligned in both `CONTRIBUTING.md` files.
Keep template maintenance instructions in this root guide.

### Render the affected choices

Run these commands from the repository root. Use new directories outside the
repository for the generated output:

```sh
mise exec copier -- copier copy --defaults --skip-tasks --vcs-ref=HEAD \
  --data q000_project_name=TemplateCheck --data q000_ci=github \
  --data q010_use_ai=true --data q010_use_taste_skill=true \
  . ../copier-template-check-github

mise exec copier -- copier copy --defaults --skip-tasks --vcs-ref=HEAD \
  --data q000_project_name=TemplateCheck --data q000_ci=gitlab \
  --data q010_use_ai=false \
  . ../copier-template-check-gitlab

mise exec copier -- copier copy --defaults --skip-tasks --vcs-ref=HEAD \
  --data q000_project_name=TemplateCheck --data q000_ci=forgejo \
  --data q010_use_ai=true --data q010_use_taste_skill=false \
  . ../copier-template-check-forgejo
```

`mise exec copier` runs Copier through mise without adding it as a project dependency.
`--vcs-ref=HEAD` selects the current revision rather than the latest release tag.
`--skip-tasks` skips post-copy commands, including license generation.
These commands check rendering. They do not test post-copy commands or migrations.

Inspect the generated content and selected CI files.
When `q010_use_ai` is false, verify AI files are omitted. When it is true, check that
`AGENTS.md`, `.config/capa/config.yaml`, and the optional taste skill render as
selected.
Repeat with other affected combinations of `q000_ci`, `q010_use_ai`, and `q010_use_taste_skill`.

If a change affects post-copy commands, test them in a disposable project.
If it affects update behavior or migrations, test `copier update` from the relevant
previous template version and inspect the resulting changes.
Include the tested answers and starting version in your pull request.

To update template tool pins, run `mise upgrade --bump` for the root tools, then
`mise run sync:mise`. The sync uses root pins for shared tools and resolves and
pins the latest versions of template-only tools and remaining `latest` requests.
If a `latest` request cannot be resolved, the command warns and keeps that
`latest` request. Run `mise run sync:mise --check` (or the `sync-pins` step in
`hk`) to check whether pins are up to date without modifying files.

## Format and check your changes

Run the configured tasks from the repository root:

```sh
mise run fmt
mise run check
```

The `fmt` task formats the repository. Review its diff before committing.
The `check` task verifies generated Pkl, runs the hook tests and hk checks,
and validates commit history with cocogitto. The hk checks include Bun type
checking and tests. To run just the Bun tests, use `mise run test`.
The Copier update test uses Git and `mise exec copier@latest` to run Copier; the first run may need
network access to install Copier. The test uses a temporary template and projects.
These tasks are defined in `.config/mise/config.toml`.

For a smaller formatting change, pass the affected files to
`mise exec -- hk fix --no-stage`. Agent-specific guidance for scoped checks
lives in `AGENTS.md`, when that file exists.

Fix hook failures and retry without bypassing the hooks.
Correct spelling errors. Add legitimate project terms to `.config/cspell.yaml`.
CI also runs MegaLinter. Read its reports and `.config/mega-linter.yml` when a check fails.

## Releases

Push the release tag before merging the release pull request into `main` using a
merge commit. The package workflow publishes tags newly reachable from `main`
after that merge. A tag pushed after its commit is already on `main` does not
trigger publication.

### Starlight Docs versions

This repository keeps one Docs version for every signed `v*` tag from `v0.44.0`
onward, including pre-releases. The slug is the tag without `v`. The label is
the signed tag.

`prepare-release` creates or resumes the release branch and learns the upcoming
tag. For Starlight, it checks commits affecting `docs/content/docs/` (excluding
frozen versions), `docs/assets/`, and `docs/public/` since the last signed `v*`
tag, or in the last 36 hours when no signed tag exists. If none exist, it asks
whether to continue or update Docs source. It also requires
`docs/content/docs/<slug>/` and `docs/content/versions/<slug>.json` before the
bump. If either is missing, freeze the Docs version, commit it, and re-run the
skill on the same branch. The skill does not copy Docs source or run
`accuracy-verifier`. After a signed pre-release `v*` tag, ask which next signed
tag the Next-release Docs source must describe.

On the release branch, before the version bump:

1. Make the Next-release Docs source describe the upcoming tag's codebase.
2. Set `current.label` in `astro.config.mjs` to that tag.
3. Add the slug and label to the `starlight-versions` list. Keep every earlier
   signed `v*` entry.
4. Run `bun run docs:build`, restore a final newline on copied Markdown if needed,
   format the copied files if `bun fmt` requires it, and commit the copied Docs
   version.
5. Use `accuracy-verifier` when you need to check Docs claims against that
   codebase.

After the bump, update the Next-release Docs source on the same release branch.
A Docs version must keep describing its own tag. The Docs version becomes public
after the `main` Docs site deploy.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```text
<type>(<scope>): <description>
```

The scope is optional.

Examples:

```text
fix(hk): correct the formatting hook
feat(mise): add a development tool
docs: clarify setup instructions
```

Use `cog.toml` for the configured scopes. Keep each commit focused on one change.
Follow any AI attribution and work-log requirements in the applicable `AGENTS.md`.

## Open a pull request

Describe the problem and the resulting behavior. Link the related issue, if any.
Include the following information:

- The root and template files affected by the change.
- The commands and Copier answer combinations that you tested.
- Any check failures, skipped checks, or compatibility effects.
- The effect on both new projects and existing projects that run `copier update`.

Review the final diff and keep unrelated changes out of the pull request.
Respond to review feedback and fix failed CI checks.
The GitHub workflows run mise checks and MegaLinter.
