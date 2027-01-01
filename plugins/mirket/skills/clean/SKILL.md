---
name: clean
description: "Task cleanup and commit readiness."
---

# clean

## Before delivery

Before deleting task leftovers or authorized paths, check ownership, references and recovery. Preserve unrelated work and active evidence. For irreplaceable content, verify a [recovery copy](../execute/references/Workspace.md) and restore instructions.

## Check readiness

Compare staged, unstaged and untracked changes. Trace changed interfaces into callers, instructions and generated outputs. For a command rename, safely check both names. Verify [delivery](../execute/references/VerifyDelivery.md) without relying on unrelated local changes.

Hold the commit if the change breaks a consumer. Identify the owner and the check to repeat. Report unrelated issues separately. For readiness alone, stop before staging.

## Before an authorized commit

Isolate authorized hunks. Check the exact commit contents for unrelated edits, private records and recovery copies. Preserve other staged work. Stop if overlapping edits prevent safe isolation. After committing, verify the recorded diff and remaining worktree state.
