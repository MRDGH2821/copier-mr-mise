# Copier migration backup strategy

File-move migrations stay in unversioned `_migrations` (no one-time repo adoption in `_tasks`) so they run on every `copier update` between tagged versions without depending on release tag alignment.

File-move migrations stage legacy files in `before` and restore or merge them in `after` with POSIX-portable commands (`mv`, `find`, `cmp`) instead of GNU-only `mv -b` or `cp -an`.

User-only files move into place, identical files are dropped, and differing collisions are merged inline into the destination using `git merge-file -p --no-diff3 --diff-algorithm=histogram` against an empty base (`mktemp`) with `migrated` on top and `incoming` on the bottom.

When `git merge-file` reports conflicts inside a Git worktree (`status` 1–127), `restore()` also registers stage 2 (`migrated`) and stage 3 (`incoming`) in `.git/index` via `git hash-object -w` and `git update-index --index-info` so `git status` and merge tools flag the file as unmerged (`AA`) until resolved with `git add`.

When `git` is unavailable, either path is a symlink, `git merge-file` errors (`status > 127`), or the destination already contains conflict markers from an earlier `restore()` call, `restore()` falls back to saving the staged file alongside as `.bak` (or `.bak.1`, `.bak.2`, etc. if a backup already exists).
