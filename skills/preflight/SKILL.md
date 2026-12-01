---
name: preflight
description: "Check environment readiness or diagnose a missing capability that blocks the task."
---

# Preflight

## Diagnose the blocker

Identify the target and required capabilities, using existing [tool requirements](../equip/SKILL.md) where available. If an approved, equivalent tool already answers the question, the task owner can use it directly. Otherwise inspect the configuration that governs execution, such as the container, lockfile or CI job. Report what is ready, missing, incompatible or unknown without exposing secrets.

## Use equivalent evidence

For keyboard behavior, a host browser exercising the same build can run the [interaction check](../design/references/flows/CollectEvidence.md#check-an-interaction). Ask before substituting weaker or uncertain evidence. Report where the check ran: a matched local run can verify behavior while CI execution remains unverified.

## Set up and hand back

Verify the setup command and its effects before authorized changes. For recurring missing capabilities, identify the shared setup fix and apply it only under authority for that shared environment. Verify basic function in the target. Return readiness evidence and any blocked acceptance check to its owner, including [Deploy](../deploy/SKILL.md) or [Migrate](../migrate/SKILL.md) where applicable.
