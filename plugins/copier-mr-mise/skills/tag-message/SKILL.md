---
description: Draft an annotated SemVer tag message from commits since the previous release tag. Use when asked for a tag message or release annotation.
name: tag-message
---

# Tag message

Draft a brief annotated tag message from Git history while leaving tags and refs untouched.

## Steps

1. **Locate the previous SemVer tag** reachable from `HEAD` (including lightweight and annotated tags).
   - Match valid SemVer tags (optional `v` prefix, prerelease, and build suffixes); parse and compare SemVer precedence directly instead of relying on tag dates or Git glob patterns.
   - Treat a SemVer tag on `HEAD` itself as the previous tag (meaning zero new commits).
   - When multiple SemVer tags point to the nearest reachable commit, pick the highest SemVer precedence; ask the user which tag to use only if precedence is still tied.
   - Report any incomplete tag history or shallow clone; if no reachable SemVer tag exists, report that and stop.

2. **Inspect `<previous-tag>..HEAD`**.
   - If the range has no commits, report that and stop.
   - Read commit subjects and bodies; inspect diffs when commit messages leave intent unclear.

3. **Output the annotation**.
   - Return only a clear one- or two-line summary of the most meaningful changes.
   - Output text only; leave local and remote tags unmodified.
