---
name: deploy
description: "CI/CD, rollouts, service health and recovery."
---

# deploy

For a failing build or promotion rule, start with [delivery pipelines](references/DeliveryPipelines.md). For a specific tool, use its [stack guide](references/README.md). For live symptoms, go to [operations](#operate-and-recover).

## Establish readiness

Pin the [tested candidate](../execute/references/VersionedDistribution.md), environment, account, region and baseline. Production activation needs authority for that candidate and target separate from publication. Readiness alone ends with a judgment and gaps.

Check changed dependencies, capacity, access and monitoring. Define stop thresholds and observation window. Verify recovery against [state changes](../migrate/SKILL.md). Stage exposure when recovery is costly.

## Roll out and observe

Promote the tested artifact. For rebuilds, verify inputs and behavior before traffic. Record the operation ID. Reconcile uncertain outcomes with served state before retrying.

Verify served identity and consumer paths. Confirm traffic reached the changed version before interpreting error rates. Compare health with baseline throughout the requested window. Report activation and observed behavior separately. At a stop threshold halt exposure and verify authorized rollback or forward repair. Escalate if recovery risks data loss or exceeds authority.

## Operate and recover

Check freshness at the consumer. For incidents, conflicting signals or restores use [health and recovery](references/operations/HealthAndRecovery.md). Preserve evidence during mitigation. Reconcile state, backlog and loss before declaring recovery. External messages require authority.
