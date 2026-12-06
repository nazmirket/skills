# Web interface patterns

Use the section for the control or interaction being changed. Start with an established accessible project component or the simplest native control that matches the behavior. Preserve familiar conventions when styling it. Open [Accessibility](../concepts/Accessibility.md) for names, input, focus and verification.

## Navigation, disclosure and overlays

| Need | Choose | Verify |
| --- | --- | --- |
| Navigate to another page or location | Use a real link. Give the current page an identifiable state, such as `aria-current="page"`. Site navigation usually uses links and disclosure buttons; an application menu has a different keyboard contract. | Tab to the link and follow it. Check direct load, back navigation and the current-page cue where they matter. |
| Reveal content in place | Use `<details>` and `<summary>` for a simple disclosure, or an established button with an expanded state. | Toggle by keyboard and touch. Collapsed controls should leave the tab order. Keep the label meaningful in both states. |
| Open an interrupting task or confirm a consequential action | Use a tested modal component or use `<dialog>` with `showModal()`. Name it from its heading. Choose initial focus based on the content and consequences; a safe action makes a better default for an irreversible decision. | Open by keyboard, exercise Tab and Shift+Tab, close with Escape and an explicit control, and verify focus returns to the invoker or a logical next control if it was removed. Verify the background cannot be operated while modal. |
| Reveal related actions without blocking the page | Use an established nonmodal popup or a supported popover with a clear trigger and appropriate dismissal. Popover placement and dismissal do not implement a menu or listbox's semantics or keyboard behavior. | Open and dismiss by the relevant inputs, observe focus, and verify that the trigger and popup remain reachable at narrow or zoomed sizes. |
| Switch among panels in one place | Use a tested tabs pattern only for related panels, with a communicated selected tab and the expected arrow-key behavior. Use link navigation for separate destinations. Prefer explicit activation if showing a panel incurs noticeable latency. | Move focus across tabs, change the panel as intended, and verify selection, reading order and tab order in the active panel. |

As a concrete check, open a confirmation dialog from the middle row of a list, cancel, and confirm keyboard focus returns to that row's trigger. On a successful action that removes the row, put focus on the next available related control and report the change. Verify both outcomes through the [focused interaction check](../flows/CollectEvidence.md#check-an-interaction).

## Forms and choices

- Use persistent labels, a useful `name`, appropriate `type` and `autocomplete` values, and `inputmode` when it improves input without changing the value's meaning. A postal code or account identifier is text even when some examples contain only digits. Test paste, autofill and international examples when supported. A placeholder is supplementary, not the label.
- Link instructions and field errors to their control. Use `aria-invalid` when validation determines a value is invalid. Explain the problem and how to fix it. On failure keep valid work and expose the relevant error where it can be found with the keyboard. For a multi-field form, a linked summary can help people reach errors. Exercise [form recovery](../concepts/UX.md#review-the-whole-task) using both client and server failures where relevant.
- Use native checkboxes or radios for standard grouped choices with a meaningful group label. Start with a native select for straightforward ordering and selection. Use an established combobox only when searching or editing options materially helps the user. Verify typing, selection, dismissal, and the difference between the highlighted option and the committed value. For a custom widget, check the full corresponding W3C ARIA Authoring Practices pattern.
- Show submission status at the place the action began. Keep the label and focus understandable during pending work. Prevent duplicate writes, preserve inputs through failure, and announce the committed outcome using the [state guidance](../concepts/InterfaceStates.md).

## Collections and tables

- Make filters and sort controls clear about what they affect. Distinguish no data from no matching results and from a failed load. Keep useful filters and selection through refresh and state changes; if a change must clear selection or move the person back to the first page, communicate it. For bulk actions, specify whether selection covers this page or all results and show the actual count.
- Use a semantic table with understandable headers for exact comparisons and a list for independent records. Give a sortable header a button and expose the active sort with `aria-sort` on the header cell. Put units and time range where the comparison happens, align comparable numbers and distinguish missing from zero. Keep important row actions reachable without hover.
- Preserve meaningful columns and header associations in the narrow view. Use a discoverable local scroll region when comparison needs both axes. Test the narrowest real container with the longest supported record, a missing value and sorting or filtering. Preserve keyboard access, findability and any export semantics before choosing virtualization for a measured performance problem.

## Check platform support

Check the project's minimum browser targets against the specific feature in MDN or Web Platform Baseline when relying on a newer CSS, HTML or DOM capability. Support for a core API does not establish support for all its attributes or subfeatures. Keep a working base interaction or layout; enhance only when the feature is present, using a CSS query or feature test where needed. For example, give a disclosure a useful base layout before using container queries to reorganize a sidebar. Verify the enhancement in a supporting browser and the base in a supported environment that lacks it or with the enhancement disabled. An optional transition can disappear; the action and information it serves must still work.
