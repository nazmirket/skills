---
name: migrate
description: "Schema changes, backfills and data migrations."
---

# migrate

## Define the transition

- Pin stores, versions and authorized environments. Inspect schemas, configuration and sanitized examples. Resolve mappings, conflicts and exclusions. Preserve identities, permissions, unknown fields and unrelated settings unless explicitly changing them.
- Trace readers and writers, including jobs and older clients. Prefer one transition if an authorized pause covers conversion, verification and recovery and all consumers can switch together. For overlapping versions or continued writes, plan [concurrent transitions](references/ConcurrentTransitions.md). Account for volume, locks and availability.
- Define [preservation and recovery](references/PreservationAndRecovery.md), checkpoints, stop conditions, irreversible steps and acceptance evidence. Coordinate shared cutover with [deploy](../deploy/SKILL.md). Planning alone ends here. Rehearsal and execution each need applicable authority.

## Rehearse and execute

1. Reuse rehearsal evidence matching the transformation, source contract and failure conditions. Test remaining risks on representative sanitized copies. Preview where feasible. Demonstrate restoration or forward repair against the contract before changing the target.
2. Validate inputs and conflicts before writing. Before irreversible steps, verify actual recovery inputs cover required state and accepted writes. Transform deterministically. Record checkpoints without sensitive data and reconcile them with current state before retrying. Halt affected work on invariant failure or uncertain effects.
3. Reconcile results against independent expectations. Equal row counts can hide a missing key and a duplicate. Compare identities and meaningful values. Exercise normal consumers when acceptance depends on them. Report deviations, exclusions, failures, remaining consumers, recovery options and open criteria. Keep [recovery evidence](../execute/references/Workspace.md) through the agreed interval. Retire legacy state only with authority after its last consumer leaves and recovery and retention criteria pass.
