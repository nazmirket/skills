---
name: deploy
description: "Design CI/CD, assess rollout readiness, deploy, roll back, check service health and freshness, or recover from incidents."
---

# Deploy

For CI/CD design or performance use [delivery pipelines](references/DeliveryPipelines.md). Consult [stack guides](references/README.md) for unresolved tool behavior. For health, alerts or incidents go to [operations](#operate-and-recover).

## Establish readiness

1. Pin the [candidate](../execute/references/VersionedDistribution.md) or configuration, environment, account, region and current state. Resolve ambiguity before changes. Verify authority for the exact production candidate and target separately from publication.
2. Reuse equivalent checks. Inspect relevant differences in dependencies, access, capacity and observability. Keep secrets out of evidence.
3. Set thresholds, observation window and stop conditions. Stage exposure when impact or recovery cost warrants it. Verify recovery is usable and compatible with [state changes](../migrate/SKILL.md). For readiness alone, report the candidate, target, judgment and gaps.

## Roll out and observe

Promote the tested artifact. If the target rebuilds it, verify inputs and resulting behavior before directing traffic. Record the operation ID. After an uncertain outcome, inspect the operation and served state. Retry only when unapplied and safe.

Verify the served identity, consumer paths and dependencies. Compare health with baseline over the agreed window. Continue a requested watch until its condition is met or blocked. Report activation separately from verified behavior, with target, identity and open risks.

At a stop condition halt further exposure. Check preconditions for authorized rollback or forward repair and verify recovery. Preserve evidence and escalate if recovery exceeds authority or could damage state.

## Operate and recover

For a simple check, verify the consumer path and freshness on the named service and target. Report the observed window and gaps. For conflicting signals, incidents or backup restoration use [health and recovery](references/operations/HealthAndRecovery.md).

During authorized mitigation, preserve evidence and prefer reversible action. Use [rollout checks](#roll-out-and-observe) when switching software. Reconcile state before declaring recovery. Report recovered behavior, backlog or loss and who acts next. External messages require authority.
