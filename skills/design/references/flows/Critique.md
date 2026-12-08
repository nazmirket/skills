# Critique visual work

Use to judge visual or interaction design against its brief. For a single behavior question, go directly to [Check an interaction](CollectEvidence.md#check-an-interaction). A review-only request ends with findings.

## Load the deliverable's format

Identify what is being judged. Use its format guide to choose the inspection criteria before running probes or assigning evidence collection. A web banner uses [Banner Design](../formats/BannerDesign.md) for its crop and legibility. An embedded 3D scene uses [Scene Design](../formats/SceneDesign.md) for scene behavior. A checkout dialog uses [Web Design](../formats/WebDesign.md) for the app flow. Use the [format index](../formats/README.md) for other deliverables. Add another format only for a distinct question.

## Inspect and report

1. **Establish the comparison.** Name the intended reader or user, task, brief, build and states. For a change, match baseline and revision by content, viewport, theme, zoom, input and state. Include the primary path and the adverse width or state most likely to change the verdict. For a design system, sample affected components in context.
2. **Check visual evidence.** Reuse full originals from the initial inspection when they meet the [capture standard](../tools/Screenshot.md) for this build, surface and state. Obtain missing originals where possible. For page and layout critiques inspect the whole composition. For a component-only verdict inspect the complete component in context. Read the actual pixels around findings. Keep matched full originals for change claims.
3. **Judge the design in use.** Look at the render before explaining the code or leaning on a detector report. Where does attention land first? Can the person identify the purpose and the next action? What in this view belongs to this subject, and does it carry into the next state? Check emphasis, grouping, type, imagery and feedback. Use the [generic styling check](Polish.md#remove-generic-styling) to recognize what masks the task. Exercise the affected task, relevant input and recovery; reuse matching tests. Use the [content fixtures](CollectEvidence.md#stress-content) when data could change the verdict. Playback, focus movement and completion need direct evidence.
4. **Rank findings by their effect.** Put blocked tasks, inaccessible controls and misleading outcomes ahead of hierarchy or decorative refinements. For each material issue give the route, state and location, evidence, effect, smallest correction and a retest. Distinguish introduced regressions, existing defects, inference and preferences. Report anything a missing render, device or state prevents you from judging.

For a material finding, give an observation another reviewer can check. "The top section feels generic" is weak. "At 390 CSS pixels the first view shows a headline and three badges, but none identifies what is repaired; the only supported service list starts below the first action" connects composition to a decision. A retest checks that readers can name an eligible service before opening the intake. Treat a preferred palette or typeface as a preference unless it causes a documented problem or conflicts with the approved direction.

If edits are authorized, use the relevant design flow to repair the cause. Repeat the matching capture and interaction checks on the revised artifact and adjacent states. Deliver the requested entry point or files, editable sources when needed and reviewable originals.

## Judge a polish pass

Compare before and after for the same task, fixture, width, theme and state. Judge only the affected surface and meaningful spillover. Keep separate results for these checks:

| Question | Evidence that answers it |
| --- | --- |
| Does the actual task still work? | Repeat the same input through the real result, including relevant confirmation, focus, saved values or recovery. A screenshot cannot prove equivalent behavior. |
| Is the original problem gone? | Locate the same issue in the matched render and exercise the condition that exposed it. Name the changed relationship, e.g. the latest reading and its timestamp now scan as one group. Prefer a concrete observation over a style score. |
| Does the interface still belong to this product? | Compare recognizable details, approved facts and working conventions with the baseline and a suitable neighboring surface. Keep an intentional card, pattern or flourish if it still serves the task. |
| Did the change make anything else worse? | Inspect a revealing narrow, dark, long-content, pending or keyboard state as applicable. When a shared rule changes, verify a contrasting caller. Use [Interface Finish](../concepts/InterfaceFinish.md) to narrow the check to the affected decisions. |

Give each material criterion its actual result and any evidence gap. A clean scan, a global reskin or an attractive happy-path capture cannot make up for a broken task or lost meaning. Make the smallest in-scope correction and rerun its check before accepting the pass.
