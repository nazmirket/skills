---
name: code
description: "Implement features, APIs and CLIs; explain or optimize stack behavior."
---

# code

Answer self-contained questions directly. For changes, trace a caller and identify the expected result. Prove a risky assumption on one path before extending it. Choose a guide only where needed.

- [Engineering practices](references/EngineeringPractices.md): which invariant could break? For [writes](references/EngineeringPractices.md#protect-transactional-state), what can a caller safely retry after a lost response?
- [Module interfaces](references/ModuleInterfaces.md): do multiple callers coordinate the same sequence?
- [CLI contracts](references/CommandLineInterfaces.md): check streams and exit status separately.
- [Performance](../execute/references/MeasuredImprovement.md): compare equivalent results under the same load.
- [Stack guides](references/README.md): verify version-sensitive behavior against the installed stack.

Before UI changes, load [design](../design/SKILL.md) and its relevant guide.

Exercise the change through the caller. Check an affected failure case and preserve unrelated outputs, errors and side effects. Report what remains unverified.
