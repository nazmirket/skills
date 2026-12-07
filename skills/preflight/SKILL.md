---
name: preflight
description: "Check environment readiness or diagnose a missing capability that blocks the task."
---

# Preflight

## Diagnose the blocker

Identify the target and required capabilities, using existing [tool requirements](../equip/SKILL.md) where available. Use an approved, equivalent tool directly if it already answers the question. Otherwise inspect the configuration that governs execution, such as the container, lockfile or CI job. Report what is ready, missing, incompatible or unknown without exposing secrets.

When a tool is installed but the task still fails, or several runtimes or worktrees could be in use, follow [Verify environment readiness](references/EnvironmentReadiness.md) to check the actual execution boundary and run the smallest representative probe.

## Use equivalent evidence

For keyboard behavior, a host browser exercising the same build can run the [interaction check](../design/references/flows/CollectEvidence.md#check-an-interaction). Report where the check ran: a matched local run can verify behavior while CI execution remains unverified. Report useful partial observations and leave the unmet criterion open unless the human accepts a weaker substitute.

## Set up and hand back

Verify the setup command and its effects before authorized changes. For recurring missing capabilities, identify the shared setup fix and apply it only under authority for that shared environment. Verify basic function in the target. Report readiness and blocked acceptance checks, and reuse that evidence in [Deploy](../deploy/SKILL.md) or [Migrate](../migrate/SKILL.md) as applicable.
