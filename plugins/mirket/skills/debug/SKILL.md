---
name: debug
description: "Diagnose failures and verify fixes."
---

# debug

## Find the cause

Reuse a reliable reproduction. If the cause is unclear, [trace the first divergence](references/FirstDivergence.md) and choose a probe that separates likely causes. For stale UI, compare the response with the render. Check [diagnostic tool semantics](references/README.md) when they affect interpretation.

Keep ruled-out causes with the evidence that excluded them. If a probe fails to distinguish causes, change the probe. After repeated misses, recheck the input, environment and last confirmed event before another edit. On resume, revisit only changed premises. If blocked, name the missing observation.

## Fix and verify

For an authorized repair, preserve [caller contracts](../code/references/EngineeringPractices.md). Before UI changes load [design](../design/SKILL.md) and its applicable guide. [Replay the interaction](../design/references/flows/CollectEvidence.md#check-an-interaction) for behavior fixes.

Replay the original failure safely. Close regression gaps and report [unverified conditions](../test/SKILL.md#run-and-report). For incidents, carry evidence into [recovery](../deploy/SKILL.md#operate-and-recover).
