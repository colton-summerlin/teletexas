#!/usr/bin/env bash
# Runs the remaining spec tasks through Kiro CLI, one task per session, headless.
# Prereq (one time): kiro-cli login --license free --use-device-flow
set -euo pipefail
cd "$(dirname "$0")"
kiro-cli whoami
for t in 7 8 9 10 11; do
  echo "=== Kiro task $t ==="
  kiro-cli chat --agent teletexas-builder --no-interactive --trust-all-tools \
    "Implement task $t from .kiro/specs/teletexas-core/tasks.md. Follow the steering. Run npm run build && npm test until green, tick the task box, and git commit with message 'Kiro: task $t'." \
    2>&1 | tee "docs/kiro-task-$t.log"
done
