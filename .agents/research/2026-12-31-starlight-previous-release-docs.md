# Starlight docs: keep previous release versions visible and selectable

Researched on 2026-12-31 how this template repository and generated Starlight projects can keep previously released documentation **visible on Pages** and **selectable in the Starlight UI**. The request used "previous semantic release"; this repository versions with **Cocogitto signed `v*` tags**, not the npm `semantic-release` tool.

## Current setup

### This repository (root Starlight site)

- **Starlight is configured at the repo root** with `srcDir: "./docs"`, `publicDir: "./docs/public"`, `outDir: "./dist"`, `site: "https://mrdgh2821.github.io"`, and `base: "/copier-mr-mise"`. Content lives under `docs/content/docs/`. [`astro.config.mjs`](../../astro.config.mjs); [`docs/content.config.ts`](../../docs/content.config.ts); [ADR 0008](../../docs/adr/0008-root-docs-migrated-to-starlight.md)
- **Pinned packages on disk:** `@astrojs/starlight` 0.43.4 and `astro` 7.5.5. `package.json` requests `^0.43.4` and `^7.3.6`. [`package.json`](../../package.json); installed `node_modules/@astrojs/starlight/package.json`
- **Docs deploy is GitHub Pages from Actions.** The workflow builds with `withastro/action` and `bun run docs:build`, then `actions/deploy-pages`. Deploy runs only on non-PR `main`/`master`. Triggers are pushes and PRs that touch docs paths; **release tags are not a deploy trigger**. [`.github/workflows/starlight-docs.yml`](../../.github/workflows/starlight-docs.yml)
- **GitHub project Pages URL is `https://<owner>.github.io/<repository>/`.** Astro `base` must match that subpath. This site's `base` is `/copier-mr-mise`. [Astro: Deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/); [`astro.config.mjs`](../../astro.config.mjs)
- **`actions/deploy-pages` deploys one previously uploaded Pages artifact** named `github-pages` by default. Each successful default-branch deploy becomes the published site. [actions/deploy-pages README](https://raw.githubusercontent.com/actions/deploy-pages/main/README.md); [GitHub: Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- **GitHub Pages: one project site per repository; published sites may be no larger than 1 GB.** [GitHub: What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages); [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- **Versioning is Cocogitto, not semantic-release.** `tag_prefix = "v"`. `cog bump` calculates the next SemVer from Conventional Commits, writes a version commit, and creates a Git tag. `post_bump_hooks` then runs `git tag {{version_tag}} {{version_tag}}^{} --force --sign`. [`cog.toml`](../../cog.toml); [Cocogitto: Automatic versioning](https://docs.cocogitto.io/guide/bump.html); [Cocogitto: Tag prefix](https://docs.cocogitto.io/guide/tag.html)
- **Existing tags include `v0.43.0` and `v0.44.0`.** Tag `v0.43.0` has `zensical.toml` and no `astro.config.mjs`. Tag `v0.44.0` has `astro.config.mjs` and the current Starlight docs workflow. `git ls-tree` / `git show` on those tags
- **Root site migrated from Zensical to Starlight** to match the template default. [ADR 0008](../../docs/adr/0008-root-docs-migrated-to-starlight.md)

### Generated projects that pick Starlight

- **`q001_use_docs` defaults to `false`.** When docs are enabled, **`q002_docs_engine` defaults to `starlight`**, with `zensical` as the alternative. [`copier.yml`](../../copier.yml)
- **Template Starlight config** uses the same `srcDir: "./docs"` layout, a `site` placeholder to replace before deploying, and `base: "/{{ q000_project_slug }}"` (use `"/"` for a Forgejo repo named `pages`). [`template/astro.config.mjs.jinja`](../../template/astro.config.mjs.jinja)
- **Template pins the same Starlight/Astro ranges** when Starlight is selected. [`template/package.json.jinja`](../../template/package.json.jinja); [`template/docs/content.config.ts.jinja`](../../template/docs/content.config.ts.jinja)
- **Template `cog.toml` also uses `tag_prefix = "v"` and the same signed-tag post-bump hook.** [`template/cog.toml.jinja`](../../template/cog.toml.jinja)
- **CI provider is `q000_ci`:** `github`, `gitlab`, or `forgejo`. Only that tree is copied. [`copier.yml`](../../copier.yml); [Configure CI](../../docs/content/docs/how-to/configure-ci.mdx)

| Platform | Build                                             | Publish                                     | Current live site                                                                                                                                                                                                                                          |
| -------- | ------------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GitHub   | `withastro/action` + `bun run docs:build`         | `actions/deploy-pages` on `main`/`master`   | One artifact per repo. [template/.github/workflows/starlight-docs.yml](../../template/.github/workflows/starlight-docs.yml)                                                                                                                                |
| GitLab   | `./bin/mise exec -- bun run docs:build` → `dist/` | `pages.publish: dist` on the default branch | One production Pages deployment (no `path_prefix`). [template/.gitlab/workflows/starlight-docs.yml](../../template/.gitlab/workflows/starlight-docs.yml); [GitLab: Customize the default folder](https://docs.gitlab.com/user/project/pages/introduction/) |
| Forgejo  | `mise exec -- bun run docs:build` → `dist/`       | `git-pages/action` uploads `source: dist/`  | One site URL per repo. [template/.forgejo/workflows/starlight-docs.yml](../../template/.forgejo/workflows/starlight-docs.yml); [Codeberg: Deploying from Forgejo Actions](https://docs.codeberg.org/codeberg-pages/forgejo-actions/)                       |

GitLab project Pages URLs are `https://<namespace>.gitlab.io/<project>/` unless unique domains are on. Astro `base` must match. [GitLab Pages default domain names](https://docs.gitlab.com/user/project/pages/getting_started_part_one/); [Astro: Deploy to GitLab Pages](https://docs.astro.build/en/guides/deploy/gitlab/)

Codeberg repository sites publish at `https://<owner>.codeberg.page/<repo>/`; a repo named `pages` publishes at the subdomain root. [Codeberg Pages](https://docs.codeberg.org/codeberg-pages/)

**Today's workflows publish only the current default-branch build.** Old released docs disappear from Pages on the next default-branch deploy unless they are included in that single static tree.

## Approach 1: Starlight built-in versioning

**Does not exist.**

- Starlight's configuration reference lists `title`, `locales`, `sidebar`, `plugins`, `components`, and related keys. There is **no `versions` / versioning option**. [Starlight configuration reference](https://starlight.astro.build/reference/configuration/)
- Installed `@astrojs/starlight` 0.43.4 user-config types include `locales`, `components`, and plugins, and do not define a versions key. `node_modules/@astrojs/starlight/dist/utils/user-config.d.ts`; `node_modules/@astrojs/starlight/dist/utils/plugins.d.ts`
- A Starlight maintainer stated on 2025-12-26: **"Versioning is not a built-in native feature of Starlight."** That reply points at the long-running feature request and at a community plugin. [Discussion #3639](https://github.com/withastro/starlight/discussions/3639)
- The original request is still [Discussion #957](https://github.com/withastro/starlight/discussions/957) (opened 2023-07-21). Maintainers collected folder, branch, and tag strategies; they did not ship a first-party version switcher.

**Selector:** none. **Static Pages:** not applicable. **Cocogitto tags:** not applicable. **Cost:** wait for upstream. **This repo / generated Starlight:** cannot rely on this.

## Approach 2: community plugin `starlight-versions`

**Listed on Starlight's official plugin catalog** as "Version your Starlight documentation pages." [Starlight plugins](https://starlight.astro.build/resources/plugins)

### What it does

- **Folder-based versioning.** Current docs stay in the live docs collection. Creating a version copies current pages and assets into version directories so archived versions stay readable. [About versioning](https://starlight-versions.vercel.app/guides/about-versioning)
- **Source uses Astro `srcDir`.** `ensureNewVersion` reads `content/docs/` under `astroConfig.srcDir` and copies into `<docsDir>/<version-slug>/`. This repo's `srcDir: "./docs"` therefore archives under `docs/content/docs/<slug>/`. Plugin source: [`libs/versions.ts`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/libs/versions.ts)
- **`docsVersionsLoader` also uses `srcDir`**, loading `<srcDir>/content/versions`. [`loader.ts`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/loader.ts)
- **First-class UI selector.** The plugin overrides `ThemeSelect` and renders `VersionSelect` plus the default theme control. `VersionSelect` is a labelled `<select>` (`Select version`). [`overrides/ThemeSelect.astro`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/overrides/ThemeSelect.astro); [`components/VersionSelect.astro`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/components/VersionSelect.astro); [i18n strings](https://starlight-versions.vercel.app/guides/i18n)
- **Also overrides Search, PageTitle, and Banner** for version-scoped search and outdated-version notices. [`index.ts`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/index.ts)
- **If the site already overrides those components,** the plugin warns and skips its override; the site must render the plugin components itself. [`libs/plugin.ts`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/libs/plugin.ts)
- **Archive is triggered on `astro dev` or `astro build`** when a newly configured version slug is missing from disk (`command !== 'dev' && command !== 'build'` returns early). [`index.ts`](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/index.ts)
- **Config:** required `versions[]` with `slug` and optional `label`; optional `current.label` (default `"Latest"`); redirect `'same-page' | 'root'`. [Configuration](https://starlight-versions.vercel.app/configuration)

### Compatibility with this stack

| Constraint                             | Finding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Starlight 0.43.x                       | Peer dependency `@astrojs/starlight: ">=0.39.0"`. 0.43.4 satisfies that. [`package.json` 0.10.2](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/package.json)                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Astro 7                                | Starlight 0.41.0 added Astro 7 and dropped Astro 6; it warns that **community plugins may need updates**. [Starlight 0.41.0](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.41.0). Plugin changelog 0.8.0 added **Astro v6** and dropped v5. The plugin monorepo still lists `astro: ^6.3.1`. [CHANGELOG](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/CHANGELOG.md); [monorepo package.json](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/package.json). **This research did not run a plugin install/build against Astro 7.5.5.** |
| `base` subpath                         | 0.10.0 fixed pagination and versioned links when Astro `base` has multiple segments. [CHANGELOG 0.10.0](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/CHANGELOG.md). That matches `/copier-mr-mise` and `/{{ q000_project_slug }}`.                                                                                                                                                                                                                                                                                                                                                      |
| Static GitHub / GitLab / Forgejo Pages | One Starlight build still writes one `dist/` tree. Existing workflows can keep publishing that tree. Archived versions are extra routes inside the same build.                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Cocogitto tags                         | Plugin does **not** read Git tags. Maintainers must pick a slug (for example `0.44.0` or `v0.44.0`) and trigger the copy at release time. [Create a new version](https://starlight-versions.vercel.app/guides/create-new-version)                                                                                                                                                                                                                                                                                                                                                                                                       |
| i18n                                   | Plugin uses Starlight i18n; this template site is monolingual today. [Plugin i18n](https://starlight-versions.vercel.app/guides/i18n); [`astro.config.mjs`](../../astro.config.mjs)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

**Operational cost:** add the dependency, plugin config, `versions` collection in `docs/content.config.ts`, commit archived folders, and run the archive when cutting a release. Build time and repo size grow with each kept version. Plugin README still calls the package **early development**. [Plugin README](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/README.md); [Getting started](https://starlight-versions.vercel.app/getting-started)

**Selector:** yes, header `<select>` next to the theme switcher.

**This repository extra:** tags before `v0.44.0` are Zensical. The plugin can archive Starlight content going forward from the current `docs/content/docs/` tree. It cannot reconstruct pre-Starlight Zensical docs as Starlight versions.

**Generated Starlight projects:** same plugin path, once Astro 7 compatibility is proven.

No other versioning plugin appears on the official Starlight catalog. Some catalog themes wrap `starlight-versions`; they are a theme swap, not a separate versioning system. [Starlight plugins](https://starlight.astro.build/resources/plugins)

## Approach 3: rebuild each tag and publish version subdirectories

A Starlight maintainer sketched checkout-and-build of older refs into `--outDir=./dist/v1 --base=v1`, then a custom version picker in the nav. [Discussion #957, 2023-10-11](https://github.com/withastro/starlight/discussions/957)

A later community write-up deploys each major version as its own site and stitches paths with host rewrites. That write-up is Vercel/Netlify-specific and leaves the selector as an exercise. [webpro: Versioned documentation with Starlight](https://www.webpro.nl/scraps/versioned-docs-with-starlight-and-vercel) (linked from Starlight community content; not an owning spec)

### Fit to this template's Pages hosts

All three hosts in this template publish **one directory as the whole site**:

- GitHub: upload one Pages artifact, `deploy-pages` publishes it. [upload-pages-artifact](https://raw.githubusercontent.com/actions/upload-pages-artifact/main/README.md)
- GitLab: `pages.publish` names the folder that becomes the site; default-branch jobs in this template publish `dist`. [GitLab Pages settings: Customize the default folder](https://docs.gitlab.com/user/project/pages/introduction/); [`template/.gitlab/workflows/starlight-docs.yml`](../../template/.gitlab/workflows/starlight-docs.yml)
- Forgejo: `source` is the directory uploaded to the `site` URL. [Codeberg Forgejo Actions](https://docs.codeberg.org/codeberg-pages/forgejo-actions/)

**Multi-version hosting therefore requires assembling one combined tree** (current build at `/`, previous builds at `/<version>/`) **before** those publish steps.

### Constraints

- **Selector is not first-class.** Starlight's header has language and theme selects, not a version select. A picker needs a `components` override (`Header`, `ThemeSelect`, or `SocialIcons`). [Overrides reference](https://starlight.astro.build/reference/overrides/); [configuration `components`](https://starlight.astro.build/reference/configuration/#components)
- **Each archived build is a full Starlight site** with its own hashed assets, Pagefind index, and `base`. Switching versions is a full navigation to another static tree. Current Starlight search only covers the current build's Pagefind index unless extra merge-index work is done. [configuration `pagefind`](https://starlight.astro.build/reference/configuration/#pagefind)
- **Astro `base` must include both the Pages project subpath and the version prefix** for archived builds, for example `/copier-mr-mise/v0.44.0`. [Astro `base`](https://docs.astro.build/en/guides/deploy/github/)
- **Old tags must still build.** `v0.43.0` of this repo is Zensical, so a Starlight rebuild of that tag is the wrong engine. Generated projects that started on Starlight can rebuild later tags if those tags still contain a working Starlight toolchain.
- **CI cost:** one install+build per retained tag, plus checkout of those tags. Tag pipelines are unused today.
- **Size limits:** GitHub Pages 1 GB published; GitLab.com Pages 1 GB; GitLab Self-Managed default 100 MiB. [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits); [GitLab Pages](https://docs.gitlab.com/user/project/pages/)
- **GitHub Pages artifacts must not contain symbolic or hard links.** Combined trees should be real files. [upload-pages-artifact](https://raw.githubusercontent.com/actions/upload-pages-artifact/main/README.md)
- **GitLab "parallel deployments"** (`pages.path_prefix`) publish extra URLs such as `/<prefix>/`. They are **Premium/Ultimate**, expire after 24 hours by default, and are separate deployments rather than a Starlight version switcher. [GitLab Pages parallel deployments](https://docs.gitlab.com/user/project/pages/parallel_deployments/)
- **Forgejo `git-pages/action` has no version-folder publish mode** in Codeberg's Actions docs; the workflow uploads one `source` directory to one `site` URL. [Codeberg Forgejo Actions](https://docs.codeberg.org/codeberg-pages/forgejo-actions/)

**Selector:** custom. **Cocogitto:** natural, because each `v*` tag is a frozen tree. **Works for GitHub/GitLab/Forgejo** only after a combine step. **This repo:** only Starlight tags (`v0.44.0` onward) are candidates. **Generated Starlight projects:** viable if every retained tag still builds.

## Approach 4: GitHub / GitLab / Forgejo Pages version folders without combining

Publishing only `/v0.44.0/` on a later tag deploy **replaces** the previous site, because each host in this template publishes one complete tree. Previous version folders must already be inside that tree.

GitHub's "one Pages site per repository" and Actions artifact deploy match that model. [About GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)

**Selector:** still custom, same as Approach 3. **Not a smaller deploy model** than Approach 3; it is the hosting half of Approach 3.

## Approach 5: Astro / Starlight i18n routing as a version workaround

Starlight i18n maps **language directories** to URL prefixes and shows a **language** switcher. Locale keys are BCP-47 tags (or `root`). [Starlight i18n](https://starlight.astro.build/guides/i18n/)

Astro i18n routing likewise keys folders on locales such as `en` and `fr`. [Astro i18n](https://docs.astro.build/en/guides/internationalization/)

Starlight's "use Starlight at a subpath" tip nests content under `src/content/docs/<subpath>/`; it does not add a version picker. [Manual setup](https://starlight.astro.build/manual-setup/)

Using locales such as `v0-44-0` would reuse URL prefixes and the language menu. That reuses a language UI for versions, collides with real i18n, and is not a supported versioning feature. **Does not meet "visible and selectable" as a version control.**

## Approach 6: Zensical / mike (contrast)

Generated projects that pick **Zensical** can keep **mike** versioning: Zensical documents a transitional fork of mike and a version selector via `extra.version.provider: mike`. Native Zensical versioning is still future work. [Zensical: Versioning](https://zensical.org/docs/setup/versioning)

That path applies only when `q002_docs_engine == 'zensical'`. [`template/zensical.toml.jinja`](../../template/zensical.toml.jinja) has no version selector block today. Starlight sites cannot use mike's MkDocs deploy workflow.

## Recommendation

**Smallest approach that can make previous Starlight releases visible and selectable:** adopt **`starlight-versions`** (catalogued community plugin) after a proof build on this repo's Astro 7.5.5 + Starlight 0.43.4.

Why this is the smallest fit:

1. Starlight has no built-in versioning.
2. The plugin already ships a header version `<select>` and version-prefixed routes inside **one** static `dist/`.
3. Existing GitHub, GitLab, and Forgejo publish steps can keep uploading that single tree.
4. Peer range covers Starlight 0.43.4; `srcDir` handling matches this repo's `./docs` layout; 0.10.0 addressed multi-segment `base`.

**Release coupling (research only):** at `cog bump`, add the new version slug, run `docs:build` (or `docs:dev`) so the plugin copies current docs into `docs/content/docs/<slug>/`, and commit those files. Slugs should be URL-safe (`0.44.0` rather than a tag that contains a slash). Current docs workflows already rebuild on `docs/content/**` changes after the bump lands on `main`.

**If the Astro 7 proof build fails:** fall back to **Approach 3** (rebuild selected `v*` tags, assemble `/` + `/<slug>/`, add a custom Starlight component override for the picker, keep only tags that still build as Starlight). That matches Cocogitto tags more tightly and costs more CI and UI work.

Do **not** use i18n-as-versions. Do **not** depend on GitLab parallel deployments for durable release docs. Keep **mike** as the Zensical-only contrast.

For **this repository**, start versioning from the first Starlight release (`v0.44.0`). Pre-Starlight tags are Zensical.

For **generated Starlight projects**, the same plugin is the candidate; Zensical projects stay on mike if they need versions.

## Open questions

1. Does `starlight-versions@0.10.2` build and render correctly with **Astro 7.5.5** and Starlight 0.43.4? Plugin monorepo still pins Astro 6; this was not executed here.
2. Should version slugs keep the `v` prefix (`v0.44.0`) or match SemVer without it (`0.44.0`)? Plugin examples use `1.0` / `2.0`.
3. Archive **every** `v*` tag, or only minor/major tags, given this template's frequent 0.x releases?
4. Should archive run inside `pre_bump_hooks` / `post_bump_hooks`, or as a follow-up commit after the signed tag? The signed tag currently points at the bump commit.
5. Keep `current.label` as `"Latest"` (unreleased `main`) or pin it to the latest `v*` tag?
6. GitHub Pages 1 GB and GitLab.com 1 GB vs Self-Managed 100 MiB: how many full Starlight copies fit once Pagefind indexes are included?
7. Confirm `starlight-versions` archive + this repo's `docs/content.config.ts` path (`docsLoader` + new `versions` collection) without changing `srcDir`.
8. If Approach 3 is required, should archived tag builds keep the Starlight version from that tag, or be rebuilt with the current toolchain?

## Sources

### In-repository

- [`astro.config.mjs`](../../astro.config.mjs)
- [`package.json`](../../package.json)
- [`cog.toml`](../../cog.toml)
- [`copier.yml`](../../copier.yml)
- [`.github/workflows/starlight-docs.yml`](../../.github/workflows/starlight-docs.yml)
- [`docs/content.config.ts`](../../docs/content.config.ts)
- [`docs/adr/0004-docs-source-layout-per-engine.md`](../../docs/adr/0004-docs-source-layout-per-engine.md)
- [`docs/adr/0008-root-docs-migrated-to-starlight.md`](../../docs/adr/0008-root-docs-migrated-to-starlight.md)
- [`docs/content/docs/how-to/configure-ci.mdx`](../../docs/content/docs/how-to/configure-ci.mdx)
- [`docs/content/docs/how-to/bump-release.md`](../../docs/content/docs/how-to/bump-release.md)
- [`template/astro.config.mjs.jinja`](../../template/astro.config.mjs.jinja)
- [`template/package.json.jinja`](../../template/package.json.jinja)
- [`template/cog.toml.jinja`](../../template/cog.toml.jinja)
- [`template/docs/content.config.ts.jinja`](../../template/docs/content.config.ts.jinja)
- [`template/.github/workflows/starlight-docs.yml`](../../template/.github/workflows/starlight-docs.yml)
- [`template/.gitlab/workflows/starlight-docs.yml`](../../template/.gitlab/workflows/starlight-docs.yml)
- [`template/.forgejo/workflows/starlight-docs.yml`](../../template/.forgejo/workflows/starlight-docs.yml)
- [`template/zensical.toml.jinja`](../../template/zensical.toml.jinja)
- Installed `@astrojs/starlight@0.43.4` (`node_modules/@astrojs/starlight/package.json`, `dist/utils/user-config.d.ts`, `dist/utils/plugins.d.ts`)
- Git tags `v0.43.0` (Zensical) and `v0.44.0` (Starlight)

### Official / owning external

- [Starlight configuration reference](https://starlight.astro.build/reference/configuration/)
- [Starlight plugins catalog](https://starlight.astro.build/resources/plugins)
- [Starlight plugins reference](https://starlight.astro.build/reference/plugins/)
- [Starlight overrides](https://starlight.astro.build/reference/overrides/)
- [Starlight i18n](https://starlight.astro.build/guides/i18n/)
- [Starlight manual setup](https://starlight.astro.build/manual-setup/)
- [Discussion #957](https://github.com/withastro/starlight/discussions/957)
- [Discussion #3639](https://github.com/withastro/starlight/discussions/3639)
- [Starlight 0.41.0 release notes](https://github.com/withastro/starlight/releases/tag/%40astrojs%2Fstarlight%400.41.0)
- [Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
- [Astro GitLab Pages](https://docs.astro.build/en/guides/deploy/gitlab/)
- [Astro i18n](https://docs.astro.build/en/guides/internationalization/)
- [GitHub Pages about](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [actions/deploy-pages](https://raw.githubusercontent.com/actions/deploy-pages/main/README.md)
- [actions/upload-pages-artifact](https://raw.githubusercontent.com/actions/upload-pages-artifact/main/README.md)
- [GitLab Pages](https://docs.gitlab.com/user/project/pages/)
- [GitLab Pages settings](https://docs.gitlab.com/user/project/pages/introduction/)
- [GitLab Pages URLs](https://docs.gitlab.com/user/project/pages/getting_started_part_one/)
- [GitLab Pages parallel deployments](https://docs.gitlab.com/user/project/pages/parallel_deployments/)
- [Codeberg Pages](https://docs.codeberg.org/codeberg-pages/)
- [Codeberg Forgejo Actions deploy](https://docs.codeberg.org/codeberg-pages/forgejo-actions/)
- [Cocogitto bump](https://docs.cocogitto.io/guide/bump.html)
- [Cocogitto tag prefix](https://docs.cocogitto.io/guide/tag.html)
- [Cocogitto config](https://docs.cocogitto.io/reference/config.html)
- [starlight-versions getting started](https://starlight-versions.vercel.app/getting-started)
- [starlight-versions about versioning](https://starlight-versions.vercel.app/guides/about-versioning)
- [starlight-versions configuration](https://starlight-versions.vercel.app/configuration)
- [starlight-versions create a version](https://starlight-versions.vercel.app/guides/create-new-version)
- [starlight-versions i18n](https://starlight-versions.vercel.app/guides/i18n)
- [starlight-versions package.json](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/package.json)
- [starlight-versions CHANGELOG](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/CHANGELOG.md)
- [starlight-versions index.ts](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/index.ts)
- [starlight-versions loader.ts](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/loader.ts)
- [starlight-versions libs/versions.ts](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/libs/versions.ts)
- [starlight-versions VersionSelect](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/components/VersionSelect.astro)
- [starlight-versions ThemeSelect override](https://raw.githubusercontent.com/HiDeoo/starlight-versions/main/packages/starlight-versions/overrides/ThemeSelect.astro)
- [Zensical versioning](https://zensical.org/docs/setup/versioning)

### Community (not owning facts; cited only as approaches discussed)

- [webpro: Versioned docs with Starlight](https://www.webpro.nl/scraps/versioned-docs-with-starlight-and-vercel)
