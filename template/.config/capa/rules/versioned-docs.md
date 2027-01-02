## Versioned Starlight Docs

When this project uses the Starlight Docs engine and `starlight-versions`:

- Keep one Docs version for every signed `v*` tag, including pre-releases.
- Use the tag without the `v` prefix as the plugin slug, and the signed tag as the label. Example: slug `0.1.0`, label `v0.1.0`.
- Keep the live Docs site label on the last signed `v*` tag until release preparation learns the upcoming tag.
- A Docs version must keep describing the codebase at its own tag. Change it only to restore what that tag's codebase did.
- The Next-release Docs source must match the release-branch codebase that the upcoming signed tag will point at.
- Before `prepare-release` bumps manifests, freeze the upcoming Docs version on the release branch: set the live label to the upcoming tag, add the slug, run `docs:build`, restore a final newline on copied Markdown if the plugin stripped it, and commit the copied Docs version.
- After the bump, update the Next-release Docs source on the same release branch so later work describes the next release.
- After a signed pre-release `v*` tag, ask which next signed tag the Next-release Docs source must describe.
- `prepare-release` checks Docs source commits and requires Starlight Docs version files. If files are missing, commit the frozen version and re-run the skill on the same release branch. It does not copy Docs source or run `accuracy-verifier`.
- Use `accuracy-verifier` when you need to check Docs claims against the matching codebase.
