---
name: refactor
description: "Simplify code while preserving caller behavior."
---

# refactor

Compare caller-visible results before and after the change, including order, errors and side effects. Characterize untested behavior at risk. Preserve unrelated edits.

[Consolidate rules](../code/references/EngineeringPractices.md) that change together. Use [reversible steps](references/ReversibleRefactors.md) when redirecting several callers. Repeat baseline checks. Support speed claims with [comparable measurements](../execute/references/MeasuredImprovement.md).

Separate existing defects from structural changes. Verify authorized corrections independently.
