#!/bin/sh
# Page "last updated" dates come from git history (lastModified: true in
# src/lib/source.ts). Vercel and CI clone only the last few commits, which
# gives older pages wrong or missing dates, so fetch the full history first.
# Does nothing on a full clone, and never fails the build.
if [ "$(git rev-parse --is-shallow-repository 2>/dev/null)" = "true" ]; then
  echo "Shallow clone: fetching full git history for page dates"
  git fetch --unshallow --quiet origin 2>/dev/null ||
    git fetch --unshallow --quiet https://github.com/pragyanfyi/atlas.git 2>/dev/null ||
    echo "Could not fetch full history; page dates may be wrong"
fi
exit 0
