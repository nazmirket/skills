---
name: debug
description: "Diagnose a concrete failure or unexpected behavior and verify the requested repair."
---

# Debug

Compare expected and observed behavior under the failing conditions. Reuse a reliable reproduction. When it and the code establish the cause, proceed to the requested outcome.

## Find the cause

[Trace the first divergence](references/FirstDivergence.md). Choose a probe that separates likely causes. For stale data on screen, inspect the actual response before changing caching or rendering. Use a [diagnostic guide](references/README.md) or version-matched help when tool behavior affects interpretation.

If reproduction fails, give the conditions, last confirmed event and missing evidence. A separately proven defect may warrant repair within scope; keep the original report open until evidence connects them.

## Fix and verify

For diagnosis alone, return the cause and evidence. For repair, fix the cause while preserving agreed behavior and [engineering contracts](../code/references/EngineeringPractices.md). Before UI layout, styling, interaction, motion or accessibility edits, load [Design](../design/SKILL.md) and its applicable guide. Use the [interaction check](../design/references/flows/CollectEvidence.md#check-an-interaction) for behavior-only repairs.

Replay the failure, extend existing regression coverage where needed and run required checks. Report cause, fix, results and [remaining gaps](../test/SKILL.md#run-and-report). During incidents, carry the evidence into [recovery](../deploy/SKILL.md#operate-and-recover).
