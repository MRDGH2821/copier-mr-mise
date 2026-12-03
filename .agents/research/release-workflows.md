# Release branch, tag, and publication workflows

Research date: 2026-12-03. Scope: documented upstream release processes and the repository at commit `2053309`. A Git tag names a Git object; a GitHub Release is a separate published record that can carry notes and assets. A release branch may be a short-lived PR branch or a long-lived supported maintenance line. Those are different designs.

## Findings

- A signed tag created before a PR merge can identify the released commit only if that exact commit survives as an ancestor of the destination branch. A merge commit preserves it; GitHub squash and rebase merges create different commits. Tagging the integrated commit after merge avoids that identity mismatch, but the repository's present CI does not discover a tag pushed only after the merge.
- Mature projects use different models. Django releases from a maintenance branch with a signed tag;
  Kubernetes stages and promotes releases from maintained release branches; Release Please merges a
  generated release PR before creating a tag and GitHub Release; semantic-release computes a release
  from commits on a release branch in CI. None establishes a universal rule that tags must be
  created before or after a PR merge.
- For this repository, the central decision is not just when to sign: ensure the tag exists remotely
  **when the main-branch push workflow enumerates tags**, points at the intended reachable commit,
  and has the desired signature. Pushing a tag later does not itself trigger the current workflow.
  Publishing before the code is merged is not required; publication occurs on the subsequent main
  push if discovery succeeds.

## Concrete upstream flows

### Django: signed release from a stable branch

Django cuts `stable/A.B.x` from `main` at feature freeze, then prepares releases on that stable
branch. Its documented process updates the version tuple, creates and verifies a signed tag, builds
and tests distributions, signs checksums, uploads to PyPI, and pushes the branch and tag as part of
publication. It bumps the stable branch to the next development version after non-prereleases.
Security fixes have a distinct procedure: rebase if necessary and fast-forward merge security
branches so fixes are plain commits. This is a maintained release-line model, not a requirement to
merge a release PR into `main` before tagging. Django's full ordering includes its own website,
Jenkins, and security timing; do not assume the same operations apply here. [Django release
guide](https://docs.djangoproject.com/en/dev/internals/howto-release-django/).

### Kubernetes: staged release from a maintained release branch

Kubernetes' release-manager handbook selects `master` for alpha/beta and `release-x.y` for RC and
official releases. Patches must be cut from the release branch HEAD. `krel stage` prepares a build;
the documented production path uses `--nomock`, then `krel release` promotes the matching staged
build. The handbook asks managers to verify the build tag and release artifacts on GitHub; it does
not specify a separate manual tag command in that sequence. Patch cherry-picks need proper approvals
and labels, passing CI, and readiness before the cutoff. This demonstrates release branches as
maintained product lines with controlled backports and staged publication, not disposable bump PRs.
[Kubernetes release-manager
handbook](https://github.com/kubernetes/sig-release/blob/master/release-engineering/handbooks/release-manager.md);
[patch release policy](https://kubernetes.io/releases/patch-releases/).

### Release Please: release PR, merge, then tag and GitHub Release

Google's Release Please examines Conventional Commits and maintains a release PR containing version
and changelog changes. Merging that PR brings the changes into the base branch; Release Please then
tags the release commit and creates a GitHub Release. Its documentation says both squash and
merge-commit methods work. A release PR is not a long-lived maintenance line, and the tool creates
the tag after integration. The Action exposes `release_created` for publication steps in the same
workflow. Its default `GITHUB_TOKEN` generally will not trigger a separate tag/release workflow; the
action documents using another suitable token when follow-on CI must trigger. Its sample requires
`contents`, `issues`, and `pull-requests` write permissions, and repository settings may need to
permit Actions to create PRs. Grant only permissions the chosen operation requires. [Release
Please](https://github.com/googleapis/release-please); [Release Please
Action](https://github.com/googleapis/release-please-action).

### semantic-release: release from a CI release branch

semantic-release analyzes commit messages since the previous tag, determines the next version,
generates notes, creates a tag, and publishes using configured plugins after CI on a release branch.
Its documented default release branches include `main`, `master`, `next`, and prerelease channels
such as `beta`; which branches are active depends on repository configuration. It need not create a
separate version-bump PR. GitHub release creation and package publication depend on
installed/configured plugins and credentials; a tag alone is not proof that either succeeded.
[semantic-release README](https://github.com/semantic-release/semantic-release).

## Tag before versus after merge

- **Create and push signed tag on the bump branch before merging**
  - Benefit: The reviewed bump commit and signed tag can be present before the main push; a merge
    commit retains that commit as an ancestor. This matches the current ancestry-based detector if
    the tag is visible when it checks out.
  - Constraints and failure modes: The tag is publicly visible before integration. A consumer or any
    independent tag-triggered automation may act on it early. A squash merge creates one new base
    commit; a rebase merge rewrites commit SHAs. The old tag then does not identify the integrated
    commit. Additional commits merged into `main` meanwhile are not necessarily included in the
    tagged tree, even when the tag is an ancestor of the merge commit.
- **Create or push signed tag after merge**
  - Benefit: Can sign the exact integrated commit, including the squash/rebase result. It avoids
    publishing an unmerged tag.
  - Constraints and failure modes: A post-merge tag push does not trigger this repository's
    branch-only workflow, and the earlier main-push run may already have found no tag. Requires a
    different trigger, explicit dispatch, or another designed publication mechanism. A tag-push
    workflow can itself publish early if tags are pushed before integration, so it needs an explicit
    ancestry/policy gate.

A local pre-merge tag that is not pushed is not visible to GitHub Actions. After a squash or rebase,
create a new signed tag on the intended integrated commit rather than reuse the old target. Avoid
moving a tag once published: different clones may retain different tag objects for the same name. A
signed annotated tag signs the tag object and its target, not the merge commit separately; signature
verification and branch rules for signed commits are separate controls. Verify the target and
signature rather than assuming that a signed tag means the tagged commit is signed or reviewed. [Git
tag documentation](https://git-scm.com/docs/git-tag); [GitHub merge
methods](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges);
[protected
branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).

## Current repository behavior

### Bump and signing

[`cog.toml`](../../cog.toml) enables the bump commit and disables Cocogitto's built-in changelog.
Its pre-bump hooks set the Bun package version without creating Bun's own tag, update the generated
hk template pin, generate `CHANGELOG.md` with git-cliff, and run `hk fix` on the changelog.
[`bump-hk-template.ts`](../../src/scripts/bump-hk-template.ts) updates exactly one matching
release-download pin. Cocogitto then creates the bump commit and tag; the post-bump hook
force-replaces the local tag with `git tag {{version_tag}} {{version_tag}}^{} --force --sign`,
signing the peeled target. The hook needs a working signing setup; it does not push the commit or
tag. A post-hook failure has no documented automatic rollback. `branch_whitelist = []` imposes no
branch restriction in this file. [Cocogitto bump guide](https://docs.cocogitto.io/guide/bump.html);
[repository configuration](../../cog.toml).

### Detection and publication

[`pkl-package.yml`](../../.github/workflows/pkl-package.yml) runs on pushes to `main`, not tag
pushes. Its read-only `release-tags` job checks out full history, verifies that
`github.event.before` names an available commit, and lists `v*` tags reachable from the new SHA but
not the before SHA. It keeps names matching its version regex. The `pkl-package` matrix checks out
each selected tag, runs `mise run pkl:dist`, extracts release notes from that tag's changelog or
falls back to generated notes, then creates a GitHub Release or clobbers matching assets and updates
notes on an existing one. The publishing job has `contents: write`; checkout credentials are not
persisted and the `gh` step receives `github.token`. The workflow does not check the tag signature,
independently test that a branch tip equals the tag target, or guarantee that the package passes
other CI workflows before publication. Its concurrency group includes the unique run ID, so separate
main-push runs are not serialized by that group.
[Workflow](../../.github/workflows/pkl-package.yml); [GitHub workflow permissions and
concurrency](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax).

### Consequences and edge cases

1. **Timing:** A tag must be available to the checkout and point to a commit newly reachable in the
   `before` to `after` interval. If the tag arrives after the merge run enumerates tags, a later
   unrelated push will usually not select it: its target was already reachable from that later
   push's `before`. A tag push alone causes no run here. Rerunning the original push workflow can
   detect the tag if it is now visible and its target fits that original interval; confirm the
   resulting release is still intended.
2. **Merge strategy:** A merge-commit PR can make a pre-pushed tagged bump commit newly reachable.
   Squash and GitHub rebase merges replace commit IDs, so the original tag generally remains
   unreachable from the merge result. Even with a merge commit, the build checks out the bump
   commit, not the merge commit; concurrent main changes can make their trees differ. [GitHub merge
   methods](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges).
3. **Version pin availability:** The bump updates the template to reference a future GitHub Release asset. A tag alone does not provide that asset; the merge and publication need to succeed before consumers can resolve it. The template and release may briefly be out of sync.
4. **Existing release and retry:** The workflow updates an existing release and uses `--clobber` for
   assets. Retries can overwrite assets; separate workflow runs are not serialized. `gh release
create` without `--verify-tag` may create a missing tag at the default branch's latest commit if
   the remote tag disappeared after discovery; that generated tag would not inherit the intended
   signature. Asset upload and release publication are not atomic. [GitHub CLI release
   creation](https://cli.github.com/manual/gh_release_create).
5. **Range and name limits:** A missing/non-commit `before` value, such as a zero SHA on branch
   creation, fails the explicit `git cat-file` check. A force-push changes ancestry assumptions. The
   filter accepts one optional `-` or `+` suffix, not a version with both prerelease and build
   metadata such as `v1.2.3-rc.1+build.1`, although the bump script accepts both.
   [Workflow](../../.github/workflows/pkl-package.yml); [bump
   script](../../src/scripts/bump-hk-template.ts).
6. **CI credentials:** GitHub suppresses most workflow events caused by `GITHUB_TOKEN`; a workflow
   that pushes the branch or tag with that token may not start the expected follow-up workflow.
   `workflow_dispatch` and `repository_dispatch` are exceptions; some PR events require approval. A
   GitHub App installation token or PAT can trigger further runs, subject to permissions and
   repository policy. [GitHub triggering
   workflows](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).

## Practical interpretation

If preserving the present workflow, a signed tag must be pushed before the main merge and the chosen merge must retain its tagged commit. Verify the tag is remote, verify its target and signature, and account for main having advanced. This is **tag-before-merge, publish-after-merge**, not tag-after-merge. It trades earlier public tag visibility for compatibility with the current detector.

If the desired policy is to tag the exact integrated commit after merge, choose an explicit
post-merge tagging and publication design instead. It must address signing-key custody, tag
protection and write permissions, triggering despite `GITHUB_TOKEN` suppression, CI gates, asset
retries, and idempotency. An ancestry check should precede any tag-triggered publication if
pre-merge publication is prohibited. These are design considerations, not changes made by this
research.

## Limitations

This compares documented upstream processes, not an exhaustive survey or proof that every project
always follows its docs. External pages are live and can change. Repository analysis is static: no
release, workflow, CI, signing operation, branch protection, remote tags, repository settings, or
publication was executed or inspected. GitHub's actual protections, credentials, and the timing of
concurrent pushes remain deployment-specific.
