---
name: code
description: "Use for engineering principles, code structure, testability and performance, and for advice on languages, frameworks, runtimes, databases and CLI contracts."
---

# Code

Apply [Engineering Practices](references/EngineeringPractices.md) to the affected code. The implementer checks the diff against the applicable principles, corrects in-scope violations and verifies the affected contract before delivery. For advice or read-only review, explain what the caller would observe and how to check it.

Before implementing a visual artifact or changing UI layout, styling, interaction, motion or accessibility, load [Design](../design/SKILL.md) and apply its relevant guide before editing. Use engineering guidance for the implementation decisions that remain.

Choose the reference by the decision. Use [module interfaces](references/ModuleInterfaces.md) when callers coordinate several steps or depend on infrastructure details. For [writes that may fail or be retried](references/EngineeringPractices.md#protect-transactional-state), start with the invariant and what callers can rely on after each outcome.

For a [command-line contract](references/CommandLineInterfaces.md), start with the caller, commands, output and exit status. When the answer depends on a particular stack, identify the language, framework, runtime, versions and conventions from available project evidence and open the most specific [stack guide](references/README.md). Add another only for a distinct concern at a boundary the change crosses. Verify version-sensitive behavior against the installed stack.

Use [Architect](../architect/SKILL.md) for lasting system choices, [Debug](../debug/SKILL.md) for unexplained failures and [Refactor](../refactor/SKILL.md) for behavior-preserving structural changes.
