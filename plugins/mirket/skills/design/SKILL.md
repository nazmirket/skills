---
name: design
description: "Create, polish, critique and verify visual work. Required before visual implementation or UI layout, styling, interaction, motion or accessibility changes."
---

# Design

Before editing, apply the relevant guide, including for code-first and delegated work. Reuse guidance in context. For a focused change, go straight to the matching section and check. An index only locates the guide.

## Choose the starting point

| Requested result | Guide |
| --- | --- |
| Refine existing UI, correct drift or remove generic styling | [Polish](references/flows/Polish.md) and [Interface Finish](references/concepts/InterfaceFinish.md). Inspect the running interface first and preserve its direction and behavior. |
| Change structure or visual direction | [Redesign](references/flows/Redesign.md) |
| Create or implement a visual artifact or interface | [Create](references/flows/Create.md) |
| Compare alternatives | [Prototype a comparison](references/flows/Create.md#compare-approaches-without-changing-production) |
| Fix or verify a known behavior | [Interaction check](references/flows/CollectEvidence.md#check-an-interaction) and the relevant pattern: [overlays](references/formats/WebOverlays.md), [forms](references/formats/WebForms.md), [collections](references/formats/WebCollections.md), [controls and navigation](references/formats/WebPatterns.md) or [mobile](references/formats/MobileDesign.md) |
| Resize, crop or export approved artwork | [Image](references/concepts/Image.md) or [Vector Design](references/formats/VectorDesign.md). Preserve the source, use deterministic edits and reopen the output to verify geometry and format. |
| Review a preview, export or interaction | [Critique](references/flows/Critique.md) for findings, [Collect Evidence](references/flows/CollectEvidence.md) for observations |
| Clarify audience, intent or constraints | [Understand](references/flows/Understand.md) or [Author Brief](references/flows/AuthorBrief.md) |
| Inspect or export with a specific tool | [Tool guides](references/tools/README.md) |

## Make and verify the decision

1. Identify the user task, what must carry over and what could break. Inspect the approved target or closest working pattern. For open choices, [choose a reference](references/flows/ChooseReference.md) for the constraint it explains. A settled direction needs no new brief or mockup.
2. For web pages, components and features use [Web Design's decision table](references/formats/WebDesign.md#open-the-guides-that-apply). For other formats select the applicable [medium](references/formats/README.md), [craft](references/concepts/README.md) or [style](references/styles/README.md). For a behavior-only fix use the focused interaction route above.
3. Build around real or clearly marked representative content, a visible priority, recognizable controls and reachable states. Use the project's visual language. When direction is open, draw a distinctive choice from the subject. [Check for generic treatments](references/flows/Polish.md#remove-generic-styling) before repeating a composition.
4. Exercise the actual action and changed input, state or width, including consequential failures and recovery. Inspect the render. Match [evidence](references/tools/Screenshot.md) to the claim: full surface for layout, complete component in context for a local edit, observed behavior for an interaction. Apply critique criteria for substantial work.

For material changes, report the pattern that informed the decision, what you observed in use and any missing checks. Keep temporary evidence in ignored project scratch space and deliver artifacts to their requested destination.
