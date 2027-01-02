#!/bin/sh
set -eu

branch=${1:?expected release branch}
current=$(git symbolic-ref --quiet --short HEAD || printf '%s' main)

case "$current" in
  chore/release-*|*/chore/release-*|chore/pre-release-*|*/chore/pre-release-*)
    if [ "$current" != "$branch" ]; then
      printf 'Current release branch %s does not match %s\n' "$current" "$branch" >&2
      exit 1
    fi
    printf 'resume\n'
    ;;
  *)
    if git show-ref --verify --quiet "refs/heads/$branch"; then
      printf 'Release branch %s already exists\n' "$branch" >&2
      exit 1
    fi
    printf 'create\n'
    ;;
esac
