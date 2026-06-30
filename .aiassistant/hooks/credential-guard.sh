#!/bin/bash
# Block commits containing potential secrets
set -e
if git diff --cached --diff-filter=ACM | grep -qE '(api[_-]?key|secret|password|token|credential)\s*[:=]\s*["\x27]?(?!\$)'; then
  echo "ERROR: Possible secret detected in staged changes. Remove it before committing."
  exit 1
fi
