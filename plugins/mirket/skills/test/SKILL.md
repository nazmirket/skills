---
name: test
description: "Choose checks, fill regression gaps, interpret failures or benchmark behavior and performance."
---

# Test

Run known checks directly. When choosing a check, start with an independent expectation: a specification, accepted example or decision. Resolve material conflicts while continuing undisputed checks.

## Choose the check

- Reuse evidence for the same revision, inputs and relevant environment. Run the smallest check that covers the gap plus outstanding required checks. Consult the [runner guide](references/README.md) when runner behavior matters.
- For new [behavior tests](references/BehaviorTests.md), control nondeterminism and test an observable result near the cause. If a regression reached a user workflow, [replay it through the final effect](references/BehaviorTests.md#replay-a-workflow-regression). Check manually where automation is unreliable.
- Reuse a demonstrated failure or reproduce it on the original in isolation when safe. Confirm the fix passes. Never replay consequential live effects to obtain a baseline.
- For visual claims use the [capture standard](../design/references/tools/Screenshot.md). For speedups require [repeated comparable measurements](../execute/references/MeasuredImprovement.md); for model or tool choices [benchmark representative tasks](../execute/references/TaskRouting.md#benchmark-a-route).

## Run and report

A pass on retry leaves the earlier failure unexplained. Preserve both outcomes and run a targeted diagnostic if available. [Investigate](../debug/SKILL.md) when in scope.

Distinguish passes, failures and unverified criteria. Give enough context to reproduce discrepancies: target, steps, input, expected and actual results. Name the missing capability and remaining check for blockers. Respect environment and release gates.
