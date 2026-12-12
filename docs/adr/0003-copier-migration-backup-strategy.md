# Copier migration backup strategy

File-move migrations stay in versioned `_migrations` (no one-time repo adoption in `_tasks`) so updates run each move once and never re-trigger on later `copier update` runs.

File-move migrations stage legacy files in `before` and restore or merge them in `after` with POSIX-portable commands (`mv`, `find`, `cmp`) instead of GNU-only `mv -b` or `cp -an`. Incoming template files stay at their destination, user-only files move into place, and colliding files whose contents differ are saved alongside as `.bak`.
