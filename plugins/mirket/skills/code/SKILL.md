---
name: code
description: "Implement features, design API or CLI contracts, tune performance and answer language, framework, runtime or database questions."
---

# Code

Trace a representative caller. Identify what should change and which outputs, errors and side effects must stay stable. Match local conventions and apply [engineering practices](references/EngineeringPractices.md) to the affected path.

Before visual work or changes to UI layout, styling, interaction, motion or accessibility, load [Design](../design/SKILL.md) and its relevant guide.

- When callers coordinate several steps or depend on infrastructure details, consider a [module interface](references/ModuleInterfaces.md).
- For [writes and retries](references/EngineeringPractices.md#protect-transactional-state), define the invariant and what callers can rely on after failure or an uncertain result.
- For a [CLI](references/CommandLineInterfaces.md), check commands, output streams and exit status from the caller's perspective.
- When behavior depends on the stack, use the specific [stack guide](references/README.md) and verify version-sensitive details against the installed implementation.

Inspect the diff, correct in-scope violations and verify the caller's result. For advice, explain the observable behavior and how to check it.
