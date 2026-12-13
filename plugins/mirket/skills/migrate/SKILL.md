---
name: migrate
description: "Plan, rehearse or execute schema changes, backfills and persistent-state migrations with compatibility or recovery risks."
---

# Migrate

For routine reversible edits proceed directly. For migrations, define what must survive each step and how to prove it.

## Define the transition

- Pin stores, versions and authorized environments. Inspect schemas, configuration and sanitized examples. Resolve mappings, conflicts and exclusions. Preserve identities, permissions, unknown fields and unrelated settings unless explicitly changing them.
- Trace readers and writers, including jobs and older clients. Prefer one transition when interruption and recovery limits allow. Plan [concurrent transitions](references/ConcurrentTransitions.md) when versions overlap or writes continue. Account for volume, locks and availability.
- Define [preservation and recovery](references/PreservationAndRecovery.md), checkpoints, stop conditions, irreversible steps and acceptance evidence. Coordinate shared cutover with [Deploy](../deploy/SKILL.md). Planning alone ends here. Rehearsal and execution each need applicable authority.

## Rehearse and execute

1. Reuse rehearsal evidence matching the transformation, source contract and failure conditions. Test remaining risks on representative sanitized copies. Preview where feasible. Demonstrate restoration or forward repair against the contract before changing the target.
2. Validate inputs and conflicts before writing. Before irreversible steps, verify actual recovery inputs cover required state and accepted writes. Transform deterministically. Record checkpoints without sensitive data and reconcile them with current state before retrying. Halt affected work on invariant failure or uncertain effects.
3. Reconcile results against independent expectations. Exercise normal consumers when acceptance depends on them. Report deviations, exclusions, failures, remaining consumers, recovery options and open criteria. Keep [recovery evidence](../execute/references/Workspace.md) through the agreed interval. Retire legacy state only with authority after its last consumer leaves and recovery and retention criteria pass.
