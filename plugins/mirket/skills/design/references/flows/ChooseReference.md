# Choose a design reference

Use a reference to settle a specific question about direction, layout or interaction. For original work, the source material itself can lead: the rhythm of a score, the shape of a tool or the sequence of a repair. Test the idea on actual content. Look elsewhere only for a gap that affects the result.

## Start with the project's evidence

1. **Use an approved target where it is specific.** Open the actual frame, prototype or image. Check its version, content, viewport, state and annotations. Treat only specified details as fixed. For an implementation, use [reference translation](Create.md#implement-a-supplied-visual-reference). For existing product behavior, also inspect the live path; a still cannot establish keyboard operation, validation, breakpoint behavior or the states it leaves out.
2. **Use the closest working pattern for the rest.** Read project design instructions where present. Find a comparable route, component or story with the same task, input, and density, then inspect its source for tokens, assets and variants. Inherit useful rules even if the team has no separate design document. For a real brand, verify the approved asset or token instead of guessing its color, font or mark. Preserve the approved identity and working behavior identified in the [redesign baseline](Redesign.md).
3. **Fill a material gap with a targeted reference.** For a visual choice, select a real example that shares the audience's task, content shape or physical constraint. Inspect its actual use at a comparable width or state. For a control, interaction or web capability, consult the [pattern guide](../formats/WebPatterns.md) and the applicable platform, design-system or standards documentation if behavior or support is uncertain. Check the project's target engines or devices. External examples do not override the approved brief, standards or established contracts.

A design reference may explain hierarchy without proving behavior. A working component may establish interaction without explaining the right copy or placement. Use each reference for the part it can establish; a screenshot of a desktop dialog alone cannot settle Escape, validation or what happens at narrow widths.

## Translate one decision at a time

- Say what the reference lets the user do and what mechanism makes it work. Carry the relationship over to this product's content. Borrow a reading order, density choice, visible state or interaction convention rather than unrelated branding, assets or a whole page composition.
- Separate what you observed from what you inferred. For an incomplete mockup, use the product's behavior and design system to fill missing states. If sources conflict on a consequential change to scope, identity or behavior, ask about that choice and continue work that does not depend on it. Where an external example is unavailable, state the assumption and test a small slice against local guidance.
- Retain the source or component and the decision it informed in the working context or existing handoff. A short note suffices. For example: `OrdersTable` shows filters directly above their results; apply that relationship to the shipment list, keeping shipment-specific columns and the existing narrow overflow pattern. A known repair can reuse its current behavior and [focused interaction check](CollectEvidence.md#check-an-interaction) without visual research.

## Worked comparisons

| Decision | Borrow this | Leave this behind | Verify in your result |
| --- | --- | --- | --- |
| Present three work samples for a restoration studio | From an editorial portfolio, borrow the sequence from strongest finished work to the process that explains it. Pick an approved before/after pair or one annotated detail that proves the studio's contribution. | The reference's palette, scripts, fixed section heights and client photos. The images should be doing different work, not filling each section. | The first view identifies the work and audience. At a narrow width, the crucial detail survives the crop and the reader can reach the finished project's evidence. |
| Give a workshop operator a quick way to identify tools due today | From the incumbent inventory page, borrow the filter position, empty-state recovery and recognizable row actions. A workshop schedule may inform grouping by pickup time. | The poster-like layout and scroll reveals of a public campaign page. Repeated actions need stable targets and readable data density. | Filter to zero, restore the collection, and reach a long row's pickup action by keyboard. Confirm the full label and intended record. |
| Introduce a new disclosure or popup | From the platform pattern, borrow the semantic primitive and its input and focus behavior. The established design system supplies the visual treatment. | The demo's custom wrapper and any feature unsupported by the project's minimum browser unless the base path works. | Exercise open, close or cancel, focus order and the actual fallback. Check that the closed content leaves the accessibility tree. |

## Compare the implementation

Compare equivalent content, width and state when judging fidelity. Test a neighboring state or width where the borrowed pattern must adapt. Preserve approved relationships and materially important behavior. Note any deliberate departure and whether accessibility, platform constraints, or different content required it.
