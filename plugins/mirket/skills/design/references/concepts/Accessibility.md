# Accessibility

Use to make content and actions perceivable and usable with the relevant inputs, preferences and assistive technology. A screenshot or automated scan cannot establish conformance.

## Provide equivalent ways to act

- Start with semantic controls and native behavior. Give controls usable names, roles and states. Follow the focus order through the task and check that focus stays visible and unobscured. In a modal dialog, check initial focus, Tab and Shift+Tab cycling inside it, Escape dismissal and focus returning to the invoking control or the next logical step.
- Make important operations usable with keyboard, touch and pointer. Keep targets easy to acquire at real scale, with space between neighboring actions. Offer a visible alternative to dragging, swiping or hover when it carries a meaningful action. Test a direct tap or click as well as keyboard for drag alternatives.
- Communicate status, selection and error with more than color or motion. Give meaningful images a context-appropriate alternative, keep decorative images out of the reading path, and make important chart information available as text or data. Announce status changes when they matter without repeating every render.
- Honor reduced motion and applicable display preferences. Check contrast against the actual surrounding surfaces, including imagery and supported themes. Verify visual and semantic disabled, busy and selected states. For native or embedded experiences, honor safe areas, text scaling, platform conventions and permission or offline states.

## Check the applicable standard

For an editable combobox with a listbox popup, distinguish the active suggestion from the committed value. Exercise typing, arrow navigation, Enter to accept and Escape to dismiss. Check the expanded state and accessible option as focus moves, including implementations that keep DOM focus on the input with `aria-activedescendant`. Verify dismissal preserves the value specified by that interaction. For multi-field validation, exercise the [form recovery sequence](UX.md#review-the-whole-task).

Identify the project's target level and scope. Consult WCAG 2.2 for web success criteria and the W3C ARIA Authoring Practices for custom widgets when native controls cannot serve the task. Use platform conventions for native surfaces. When WCAG 2.2 AA applies, select the relevant checks:

| Check | What to verify |
| --- | --- |
| Contrast | Normal text generally needs 4.5:1; large text (at least 18 pt, or 14 pt bold) needs 3:1. Required visual information for active controls and states generally needs 3:1 against adjacent colors. Measure on the rendered surface, including image backgrounds and supported themes, and apply the criterion's exceptions. |
| Pointer targets | Aim for a comfortable hit area. Criterion 2.5.8 generally requires 24 by 24 CSS pixels or a qualifying exception such as sufficient spacing; measure the clickable area, not the icon. Prefer more room on touch where the task allows. |
| Enlargement and reflow | Check that text can resize to 200% without loss of content or functionality. Separately, vertically scrolling content generally needs to work at a width equivalent to 320 CSS pixels without horizontal page scroll. Where content needs two-dimensional layout, make its local overflow reachable and scrollable by keyboard. |
| Focus and alternate input | Check keyboard access, visible focus that remains reachable around sticky controls, and a single-pointer alternative to dragging where required. Verify essential status and controls by accessible role and name. Test the specific assistive-technology path when making a claim about it. |

Run the important path with the relevant inputs, preferences and difficult content in the actual preview. Record observed behavior and measurements. Use [Critique](../flows/Critique.md) when the request includes a design assessment. Name material gaps in assistive technology, device, state or criteria coverage.
