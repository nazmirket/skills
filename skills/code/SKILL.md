---
name: code
description: "Implement features, explain stack behavior, design APIs and CLIs or tune performance."
---

# code

Answer self-contained language questions directly. For changes, trace one caller and preserve unrelated outputs, errors and side effects. When uncertain, prove one path through the real boundary before extending it.

- [Engineering practices](references/EngineeringPractices.md): which invariant could break? For [writes](references/EngineeringPractices.md#protect-transactional-state), what can a caller safely retry after a lost response?
- [Module interfaces](references/ModuleInterfaces.md): do multiple callers coordinate the same sequence?
- [CLI contracts](references/CommandLineInterfaces.md): check streams and exit status separately.
- [Performance](../execute/references/MeasuredImprovement.md): compare equivalent results under the same load.
- [Stack guides](references/README.md): verify version-sensitive behavior against the installed stack.

Before UI changes, load [design](../design/SKILL.md) and its relevant guide.
