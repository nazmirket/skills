---
name: deploy
description: "Design CI/CD, assess rollout readiness, deploy or roll back, assess health, freshness or alerts, or handle incidents and backup recovery."
---

# Deploy

Use [delivery pipeline practices](references/DeliveryPipelines.md) for CI/CD design or performance. Open the matching [stack guide](references/README.md) only for unresolved tool behavior. Go directly to [operations](#operate-and-recover) for health, monitoring or incidents. Bring material security or privacy questions to [Audit](../audit/SKILL.md#security-and-privacy-review).

## Establish readiness

1. Pin the [candidate](../execute/references/VersionedDistribution.md) or configuration, environment, account or region and current state. Resolve target ambiguity before changes. Verify final authority for the exact production candidate and target independently of publication.
2. Reuse checks for the same candidate under equivalent conditions. Check differences in dependencies, access, capacity and observability that matter in the target. Use [Preflight](../preflight/SKILL.md) for unresolved setup. Keep secrets out of evidence.
3. Choose the simplest rollout within agreed limits. Stage exposure when impact or recovery cost warrants it. Use agreed thresholds or resolve material gaps. Set the observation window and stop conditions. Confirm recovery is usable before activation. For state changes, use [Migrate](../migrate/SKILL.md)'s evidence to verify rollout and recovery compatibility. A readiness-only request ends with the candidate, target, judgment and gaps.

## Roll out and observe

4. Promote the tested artifact where supported. If the target rebuilds it, verify its inputs and resulting behavior before directing traffic. Record the operation ID. For uncertain outcomes, inspect the operation and what is served. Retry only if unapplied and safe.
5. Verify the served identity, consumer paths and dependencies. Compare health with the baseline over the agreed window. Record activation and verified behavior separately. Keep unmet criteria open. Continue a requested watch until its condition is met or blocked.
6. At a stop condition, halt further exposure. Check preconditions for authorized rollback or forward repair and verify recovery. Preserve evidence and escalate if recovery exceeds authority or could damage state.
7. Report the active identity, target, outcome, health evidence and open checks or risks. Use the project's runbook location or [local workspace conventions](../execute/references/Workspace.md) for requested device-specific procedures.

## Operate and recover

Start with [health and recovery](references/operations/HealthAndRecovery.md) for stale or conflicting signals, an incident, or backup recovery. For a simple check, pin the service and target, verify the current consumer path and freshness, and report the observed window and gaps.

Health-only work ends with the judgment and any agreed watch. For authorized mitigation, preserve evidence and prefer reversible action. Use [rollout and recovery steps](#roll-out-and-observe) when switching software, [Migrate](../migrate/SKILL.md) when reconciling state, and [Debug](../debug/SKILL.md) for a cause that needs separate investigation. Report recovered behavior, remaining backlog or loss, and who acts next. External messages require authority.
