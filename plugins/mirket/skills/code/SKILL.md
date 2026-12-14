---
name: code
description: "Implement features, design API or CLI contracts, tune performance and answer language, framework, runtime or database questions."
---

# Code

Answer self-contained language questions directly. Check the project when versions, configuration or callers matter.

For changes, trace a caller. Preserve unaffected outputs, errors and side effects. Match local conventions and apply [engineering practices](references/EngineeringPractices.md) to the contract at risk. When uncertain, prove one working path through the real boundary before extending it.

Before visual work or changes to UI layout, styling, interaction, motion or accessibility, load [Design](../design/SKILL.md) and its relevant guide.

- For repeated coordination across callers, consider a [module interface](references/ModuleInterfaces.md).
- For [writes and retries](references/EngineeringPractices.md#protect-transactional-state), check the invariant after failure or an uncertain result.
- For a [CLI](references/CommandLineInterfaces.md), check commands, streams and exit status.
- For performance, [compare the same results under the same load](../execute/references/MeasuredImprovement.md).
- For stack-specific decisions, use the [matching guide](references/README.md) and verify version-sensitive details against the installed implementation.

Inspect the diff, correct in-scope violations and verify the caller's result.
