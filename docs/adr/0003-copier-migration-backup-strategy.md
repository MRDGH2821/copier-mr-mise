# Copier migration backup strategy

File-move migrations stay in unversioned `_migrations` (no one-time repo adoption in `_tasks`) so they run on every `copier update` between tagged versions without depending on release tag alignment.

File-move migrations stage legacy files in `before` and restore or merge them in `after` with POSIX-portable commands (`mv`, `find`, `cmp`) instead of GNU-only `mv -b` or `cp -an`. Incoming template files stay at their destination, user-only files move into place, and colliding files whose contents differ are saved alongside as `.bak` (falling back to `.bak.1`, `.bak.2`, etc. if a backup already exists).
