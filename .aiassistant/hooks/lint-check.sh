#!/bin/bash
# Run ESLint on changed files before commit
set -e
CHANGED=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(ts|js|mjs)$' || true)
if [ -n "$CHANGED" ]; then
  npx eslint $CHANGED --quiet 2>/dev/null || echo "Warning: lint issues found"
fi
