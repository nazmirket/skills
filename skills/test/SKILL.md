---
name: test
description: "Design regression checks, interpret failures or benchmark performance."
---

# test

## Choose the check

Use an independent expectation and reuse evidence matching the revision, inputs and environment. Run known checks directly. Consult [runner guides](references/README.md) for ambiguous results.

- [Behavior tests](references/BehaviorTests.md): control nondeterminism. Confirm a regression fails before and passes after when safe. Never replay consequential live effects for a baseline.
- [Workflow regressions](references/BehaviorTests.md#replay-a-workflow-regression): verify the final effect. Match [visual evidence](../design/references/tools/Screenshot.md) to the claim.
- [Speedups](../execute/references/MeasuredImprovement.md): repeat comparable measurements. For [model or tool comparisons](../execute/references/TaskRouting.md#benchmark-a-route), use representative tasks.

## Run and report

A passing retry leaves the original failure unexplained. Preserve both outcomes and [investigate](../debug/SKILL.md) within scope. Report reproducible discrepancies and unverified criteria.
