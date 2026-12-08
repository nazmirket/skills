# Verify health and recovery

Use for stale or conflicting health signals, a live incident, a restoration check, or a watch that must detect a known failure.

## Establish current health

1. Pin the target, served revision, affected people or consumer, dependency, and the time window that matters. Check the normal consumer path with an authorized representative input. Compare the result with the runbook objective or known baseline; report a missing threshold if it affects the judgment.
2. Check the newest underlying event and when it was collected. Check coverage for the affected consumer, region or worker. A dashboard that last received data before the incident gives no current verdict. Where a queue or workflow is involved, distinguish accepted, pending, failed and completed work at the consumer boundary. Compare lag and throughput with normal conditions.
3. For a watch, record which signal will be observed, how often or on which event, for how long, and who acts at which threshold. Include loss of the signal itself when it could hide a failure. Leave a watch open while the observed window is incomplete.

## Verify recovery

- Preserve sanitized evidence of the impact and timeline. Before replaying an uncertain action, reconcile what committed and what consumers received. Use a verified checkpoint when available. Retry only a replay-safe remainder within the agreed stop conditions.
- For a backup or restore claim, restore the relevant copy to an authorized isolated target. Reconcile identities, permissions and state up to the recovery point, and exercise a normal consumer there. Record accepted work after that point and how it will be reconciled. Use [Migrate's preservation and recovery checks](../../../migrate/references/PreservationAndRecovery.md) for consequential state transitions.
- Recheck the original consumer failure and health condition over a representative window. Record restored behavior, residual backlog or manual repair, and the next owner and action. A restore test alone does not establish that the running service has recovered.

**Example:** A queue accepts new label jobs and its dashboard shows zero errors, but the latest completion event is 45 minutes old and the dashboard has no current worker data. Submit one authorized test job and follow its ID to the resulting label. After recovery, verify the test job and representative queued jobs complete, then compare fresh backlog and error readings with the agreed watch window. Report any queued jobs needing reconciliation separately.
