---
name: execute
description: "Integrate and verify multi-part work, resolve review findings, choose model or tool scope from evidence, or prepare and publish a versioned artifact."
---

# Execute

Start with the requested outcome and the simplest check that would distinguish success from a plausible mistake. Work within the user's authority and preserve unrelated changes. Use judgment for reversible implementation choices; ask when an unresolved decision materially changes the outcome or authority.

- Work directly on routine tasks. A reference is a resource, not a required next step unless a rule makes it one. Reuse context. Consult [routing](references/Routing.md) for unclear ownership or [task evidence](references/TaskRouting.md) when selecting models, effort or tools.
- Load [Design](../design/SKILL.md) before implementing a visual artifact or changing UI layout, styling, interaction, motion or accessibility. Apply its relevant guide before editing, including in settled or delegated work. For a known interaction defect, use the [focused interaction check](../design/references/flows/CollectEvidence.md#check-an-interaction). A backend-only change or literal edit with no material design effect can proceed directly.
- Use [Plan](../plan/SKILL.md) for dependencies, risk or [coordination](../plan/SKILL.md#coordinate-workers). When an attempt fails, use the evidence to change the next step. Reconcile uncertain writes before retrying. Continue independent work when a prerequisite is missing.
- Follow project conventions for deliverables and [private scratch data](references/Workspace.md). Apply the relevant [engineering practices](../code/references/EngineeringPractices.md). For release preparation or publication, follow [Versioned Distribution](references/VersionedDistribution.md).
- Inspect the result, including delegated changes. Reuse applicable evidence, run required checks and [verify the actual delivery boundary](references/VerifyDelivery.md). For authorized corrections, [resolve findings and recheck](references/ReviewLoop.md). Use [Clean](../clean/SKILL.md) for distinct cleanup or commit work. Report material limits.
