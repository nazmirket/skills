---
name: test
description: "Use to verify behavior, regressions or performance, interpret test results, or fill a verification gap."
---

# Test

Run known checks directly. Use this guidance when you need to choose or interpret a check or fill a gap in the evidence.

## Choose the check

- Derive expectations from a specification, accepted example or decision. Resolve material conflicts and continue undisputed checks.
- Reuse applicable evidence, including CI for the exact revision and relevant matrix. Run the smallest remaining meaningful check plus unmet required checks. Open the matching [runner guide](references/README.md) only when runner behavior matters.
- For warranted, authorized coverage, use [behavior tests](references/BehaviorTests.md) to choose an observable boundary and control nondeterminism. Keep the regression case near the cause. If it reached a user workflow, [replay the affected path end to end](references/BehaviorTests.md#replay-a-workflow-regression) through the final effect. Use manual checks where automation is unreliable.
- For a new regression case, reuse an observed failure or demonstrate it on the original in isolation when safe and practical. Confirm a pass on the fix. Never replay consequential live effects just to get a failing baseline. Report limits when the original cannot be checked.

## Run and report

If a failure passes on retry, run one targeted diagnostic when available. Report each attempt and use [Debug](../debug/SKILL.md) when further investigation is in scope.

Follow the [measurement method](../execute/references/MeasuredImprovement.md) for benchmarks. For model, effort or tool comparisons, [benchmark representative tasks](../execute/references/TaskRouting.md#benchmark-a-route). A measurement-only request ends with results and limits. A speedup claim needs repeated comparable measurements.

Report target, steps, input, expected and actual results. Distinguish passes, failures and unverified checks. Name a blocker's missing capability and exact remaining check. Continue available checks and honor environment and release gates.

Use the [full-resolution capture standard](../design/references/tools/Screenshot.md) for visual checks. Reuse matching evidence in [Audit](../audit/SKILL.md), [Design critique](../design/references/flows/Critique.md) or [Author](../author/SKILL.md) reviews.
