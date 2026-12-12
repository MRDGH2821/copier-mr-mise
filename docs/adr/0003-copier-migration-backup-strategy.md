# Copier migration backup strategy

File-move migrations stay in versioned `_migrations` (no one-time repo adoption in `_tasks`) so updates run each move once and never re-trigger on later `copier update` runs.

Starting with `v0.35.1`, migrations stage legacy files in `before` and merge them in `after` with POSIX-portable commands (`mv`, `find`, `cmp`) instead of GNU-only `mv -b` or `cp -an`. Incoming template files stay at their destination, user-only files move into place, and colliding files whose contents differ are saved alongside as `.bak`.
