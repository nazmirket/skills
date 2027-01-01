---
name: execute
description: "Route tasks, choose models, integrate changes and verify releases."
---

# execute

## Find a specialist

Use the matching skill directly. Consult [routing](references/Routing.md) only for competing choices. Add a skill for a distinct decision or requirement; reuse what is already loaded.

- [Understand a project](../adapt/SKILL.md), [choose a dependency or format](../equip/SKILL.md) or [check runtime readiness](../preflight/SKILL.md).
- [Plan or coordinate](../plan/SKILL.md), [select a model or tool for this task](references/TaskRouting.md), [implement a feature](../code/SKILL.md) or [refactor](../refactor/SKILL.md).
- [Write or review documents](../author/SKILL.md), [clean up or check commit readiness](../clean/SKILL.md) or [hand off or resume](../brief/SKILL.md).

## Integrate and verify

Identify what would prove the requested outcome wrong. Check that risk early. Batch independent reads and checks unless they share mutable state or distort timings. Narrow large results at the source. Keep exit status and failure details.

Check [contracts](../code/references/EngineeringPractices.md) between parts. [Verify the assembled result](references/VerifyDelivery.md) through its consumer, including delegated work. Reconcile uncertain effects before retrying. [Resolve findings](references/ReviewLoop.md) within scope. Stop at the requested outcome; report open checks.

For [releases](references/VersionedDistribution.md), keep [scratch and recovery files](references/Workspace.md) outside the artifact.

Before visual or UI behavior changes, load [design](../design/SKILL.md) and its relevant guide.
