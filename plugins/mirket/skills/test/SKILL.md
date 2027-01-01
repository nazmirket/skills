---
name: test
description: "Regression tests, coverage and benchmarks."
---

# test

## Choose the check

Run known checks directly. Reuse evidence matching the revision, inputs and environment. Check the affected boundary against an independent expectation: a passing parser test can miss a column lost in the exported file. Consult [runner guides](references/README.md) for ambiguous results.

- [Behavior tests](references/BehaviorTests.md): control nondeterminism. Confirm a regression fails before and passes after when safe. Never replay consequential live effects for a baseline.
- [Workflow regressions](references/BehaviorTests.md#replay-a-workflow-regression): verify the final effect. Match [visual evidence](../design/references/tools/Screenshot.md) to the claim.
- [Speedups](../execute/references/MeasuredImprovement.md): repeat comparable measurements. For [model or tool comparisons](../execute/references/TaskRouting.md#benchmark-a-route), use representative tasks.

## Run and report

Check exit status, selected cases, skips and the expected effect. Zero matching tests leave the claim open. Run affected checks first, then required gates on the final candidate. A passing retry leaves the original failure unexplained. Keep both outcomes and [investigate](../debug/SKILL.md) within scope. Report discrepancies and unverified criteria.
