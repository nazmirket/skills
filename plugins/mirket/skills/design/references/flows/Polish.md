# Polish an existing interface

Preserve the product’s direction while fixing observable friction or visual drift. Changes to identity, information architecture or core flow need [redesign](Redesign.md) scope. For findings alone use [critique](Critique.md).

## Establish the baseline

Open the current route or equivalent runnable preview with real or approved fixture content. Try the primary task and the state most likely to break, such as a failed save, a long label or a narrow view. What should draw attention first?

Keep matched [evidence](CollectEvidence.md) for before and after: full surface for layout, complete component in context for a local change. Reuse matching captures. If the surface is unavailable, limit conclusions to observed states. A known behavior repair can use a [focused interaction check](CollectEvidence.md#check-an-interaction).

Inspect the owning implementation and a working neighbor or approved reference. Identify what must survive: identity, density, vocabulary, destinations, inputs, permissions, confirmation and recovery.

## Repair what gets in the way

- Prioritize misleading or blocked actions, access and recovery. Trace each issue to its effect on the task. Lint and style detectors supply leads.
- Reproduce shared behavior in an existing [preview](../formats/ComponentPreview.md) or [story](../tools/Storybook.md) and a real consumer. If only one caller fails, check its constraints and variant first. For a shared fix verify a second caller at a different width, density or theme.
- Try one representative repair before repeating it. Use [Interface Finish](../concepts/InterfaceFinish.md) for detail or the [web decision table](../formats/WebDesign.md#open-the-guides-that-apply) for affected behavior. Keep unrelated defects separate.

## Remove generic styling

At overview size, trace what leads and what follows. At reading size, find the first fact someone needs to act. If another product’s name fits unchanged, look for a missing subject, example or task. Test a suspected distraction by temporarily removing it. Keep familiar patterns that serve the brief.

| Symptom | Try and verify | Keep when |
| --- | --- | --- |
| Repeated badge, promise and button | Give each section a question and [evidence](../concepts/Content.md). Read headings and actions alone. | A short category label aids navigation or repeated access matters. |
| Equal cards conceal relationships | [Recompose one group](../concepts/Composition.md#match-the-arrangement-to-the-decision) as rows, steps or a lead with supporting items. Try the smallest and largest groups. | Items are equal and independently browsable, or a boundary identifies an interactive surface. |
| Centered opening hides the offer | Lead with actual work. Check eligibility and action at a short height with enlarged text. | One coherent message and its essential context remain reachable. |
| Interchangeable imagery | Use an [approved detail or product state](../concepts/Art.md#choose-what-the-visual-should-show). Check the narrow crop. | Atmosphere serves the brief and claims have independent proof. |
| Type, accents or effects compete | Rebuild priority with position, [type](../concepts/Typography.md#assign-type-roles) and space. Restore [color](../concepts/Colors.md#set-where-color-draws-attention) where useful. Check focus and status. | The treatment signals priority, state or identity. |
| Numbers or dividers suggest false structure | Group by alignment and space. Follow the reading order at narrow width. | Rank, sequence or dense rows need tracking. |
| Repeated entrances or pulsing controls | Test at rest, with a keyboard and with reduced [motion](../concepts/Motion.md#give-an-expressive-moment-a-purpose). | Motion reveals a relationship and the content remains available at rest. |
| Cleanup erases identity | Restore a [recognizable cue](../concepts/Brand.md#turn-a-subject-detail-into-a-visual-rule) in primary and secondary states. | Quiet presentation remains distinctive through language, density or imagery. |

## Compare a change in context

- **Repair intake:** if generic tiles obscure eligibility, put qualifying items beside the intake action. Try eligible and ineligible requests at wide and narrow widths. Can a customer find the reason and an alternative where the choice occurs?
- **Equipment reservations:** if glowing summaries compete with availability, align time slots and equipment in the existing console. Carry name, time and status through confirmation. Try a long name and a slot lost before confirmation. Can the technician choose again by keyboard?

## Verify the same path

Replay the baseline and a relevant [adverse state](../concepts/InterfaceStates.md). [Compare matched views](Critique.md#judge-a-polish-pass) at reading size, including neighboring effects and the last affected section. Recheck corrections. Report the observed improvement, preserved constraints and any unverified condition.
