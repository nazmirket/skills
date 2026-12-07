---
name: test
description: "Use to verify behavior, regressions or performance, interpret test results, or fill a verification gap."
---

# Test

Run known checks directly. Use this guidance when you need to choose or interpret a check or fill a gap in the evidence.

## Choose the check

- Derive expectations from a specification, accepted example or decision. Resolve material conflicts and continue undisputed checks.
- Reuse applicable evidence, including CI for the exact revision and relevant matrix. Run the smallest remaining meaningful check plus unmet required checks. Open the matching [runner guide](references/README.md) only when runner behavior matters.
- For warranted, authorized coverage, use [behavior tests](references/BehaviorTests.md) to choose an observable boundary and control nondeterminism in the existing harness. Use manual checks for interactions automation cannot verify reliably. Keep the regression case near the cause. If the regression reached a user workflow, exercise that entry point once.
- Run new regression cases against the original in isolation and against the fix. Confirm failure for the intended reason and a pass on the fix. Preserve the worktree and report any blocked baseline.

## Run and report

If a failure passes on retry, run one targeted diagnostic when available. Report each attempt and use [Debug](../debug/SKILL.md) when further investigation is in scope.

Follow the [measurement method](../execute/references/MeasuredImprovement.md) for benchmarks. A measurement-only request ends with results and limits. A speedup claim needs repeated comparable measurements.

Report target, steps, input, expected and actual results. Distinguish passes, failures and unverified checks. Name a blocker's missing capability and exact remaining check. Continue available checks and honor environment and release gates.

Use the [full-resolution capture standard](../design/references/tools/Screenshot.md) for visual checks. Reuse matching evidence in [Audit](../audit/SKILL.md), [Design critique](../design/references/flows/Critique.md) or [Author](../author/SKILL.md) reviews.
