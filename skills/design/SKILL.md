---
name: design
description: "Design, critique and verify visual work. Use to polish an existing UI or fix a generic, templated look. Required before implementing visual work or changing UI layout, styling, interaction, motion or accessibility, including code-first work."
---

# Design

Apply Design before implementing a visual artifact or changing UI layout, styling, interaction, motion or accessibility, including code-first and delegated work. Combine it with engineering or other guidance for the rest of the task.

For an existing interface that should feel clearer, more finished or less generic, start with [Polish](references/flows/Polish.md) before editing. Inspect the running interface and preserve the established design and behavior. Use [Redesign](references/flows/Redesign.md) when the request changes the structure or direction and [Critique](references/flows/Critique.md) for findings only.

1. **Ground each material design decision.** Inspect the approved target or the closest working product pattern. Use [Choose a design reference](references/flows/ChooseReference.md) for new direction, layout or interaction. Identify the user task, what must carry over and what could break. Use an outside example or a platform pattern when a material choice remains open. A settled direction needs no new brief or mockup.
2. **Read and apply the relevant guide before editing.** Use [Web Design's decision table](references/formats/WebDesign.md#open-the-guides-that-apply) for a web page, component or feature. For a known behavior-only repair, go directly to the [interaction check](references/flows/CollectEvidence.md#check-an-interaction) and the matching [web pattern](references/formats/WebPatterns.md) or [mobile guide](references/formats/MobileDesign.md). For other work select the matching [format](references/formats/README.md), [craft guide](references/concepts/README.md) or [style reference](references/styles/README.md). Open the actual guide; apply it to a decision and its check. Reuse relevant guidance already in context when the decision and conditions still match.
3. **Build around real use.** Start with real or clearly marked representative content, a visible priority, recognizable controls and reachable states. Use the project's visual language. When direction is open, draw a distinctive choice from the subject. Check for [generic treatments that obscure the task](references/flows/Polish.md#remove-generic-styling) before carrying a composition across a page or product.
4. **Review the result in use.** Verify the real action and the changed input, state or width, including consequential failure or recovery. For visual work, inspect the render and fix material findings before calling it polished. Use [Critique](references/flows/Critique.md) for substantial work. Match [visual evidence](references/tools/Screenshot.md) to the claim: full page at the intended CSS viewport and native 2× or greater density for page layout, complete component in context at native resolution for a local claim. A behavior-only fix needs observed behavior. Report any material check you could not perform.

| Requested result | Start here |
| --- | --- |
| New visual artifact or interface, or implementation that preserves an existing design direction | [Create](references/flows/Create.md) |
| Resize, crop or export approved artwork to exact specifications | [Image](references/concepts/Image.md) or [Vector Design](references/formats/VectorDesign.md). Preserve the source, use a deterministic edit or export, and reopen the output to check the requested geometry or format. |
| Compare visual or interaction approaches | [Prototype a comparison](references/flows/Create.md#compare-approaches-without-changing-production) |
| Change an existing interface's structure or direction, including for a concept or supplied target | [Redesign](references/flows/Redesign.md) |
| Refine existing UI, fix visual drift or remove generic styling | [Polish](references/flows/Polish.md) and the [affected craft decisions](references/concepts/InterfaceFinish.md) |
| Critique a preview, export or interaction design | [Critique](references/flows/Critique.md) and the deliverable's format |
| Verify a specific interaction outcome, such as focus returning after Escape | [Check an interaction](references/flows/CollectEvidence.md#check-an-interaction) |
| Explain how to inspect or export with a named design tool | The matching [tool guide](references/tools/README.md) |
| Record observations about existing work | [Collect Evidence](references/flows/CollectEvidence.md) |
| Explain audience, intent or problem | [Understand](references/flows/Understand.md) |
| Agree what the design must achieve and preserve | [Author Brief](references/flows/AuthorBrief.md) |

For material work, report the reference or product pattern that informed the change, the decision it supported, and what you observed in use. Keep temporary evidence in the project's ignored scratch area and deliver requested artifacts to their designated destination.
