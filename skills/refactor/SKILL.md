---
name: refactor
description: "Simplify code structure while preserving observable behavior."
---

# Refactor

Trace caller-visible outputs, ordering, errors and side effects. Resolve material contract conflicts before dependent edits. Treat incidental simplification as part of the current task.

1. Reuse matching baseline evidence or run focused checks. Characterize important untested behavior at risk. Investigate overlapping failures and note unrelated ones.
2. Apply [engineering practices](../code/references/EngineeringPractices.md). Consolidate rules that must change together. Use [reversible refactors](references/ReversibleRefactors.md) when moving a rule or redirecting several callers.
3. Inspect the diff for contract changes. Repeat the baseline cases and run remaining required checks. Report the simplification, discrepancies and outstanding checks. Support runtime claims with [comparable measurements](../execute/references/MeasuredImprovement.md).

If you uncover a defect, distinguish the existing behavior from the intended rule. Verify any authorized correction separately. Ask before changing product rules.
