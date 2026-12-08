# Colors

Use to establish palette roles, emphasis, tone, and states across the surfaces the audience will see.

## Give color a job

Begin with foreground and surface pairs from the approved identity. Assign accent, action, focus, feedback and data roles as needed. On a busy screen, reserve the strongest difference in value or saturation for the decision that matters now. A brand accent shared by a decorative label, error and primary control needs additional cues to separate their jobs.

Define the pairs before styling individual screens. Give a theme its own usable foregrounds, boundaries and feedback colors instead of inverting the light palette. On the web, use `color-scheme: light dark` at the root when the page follows the system preference and implements both schemes. If the product offers an explicit theme override, set the root `color-scheme` to the active scheme so built-in fields and scrollbars agree with the app. Verify a reload and the override against the opposite OS preference. Check control appearance and focus in forced colors where relevant. Retain operating-system cues unless an essential use needs a tested replacement.

## Set where color draws attention

1. Compare the key action or content with its neighbors on the actual surface. Large areas, strong light-dark edges and high saturation all draw the eye. Try an overview in grayscale to judge relative prominence. Use measured contrast for legibility; grayscale is only a hierarchy check.
2. Choose which region can carry richer color without weakening the task. An exhibition poster can let the background carry the identity. In a repeated work screen, a strong accent on every surface, badge and control makes selection and exceptions difficult to see. Put color into the content or one meaningful state and keep supporting surfaces quiet enough to read.
3. Keep the approved accent recognizable. If its exact swatch cannot carry small text or a control label, use it for a fill, illustration or larger mark and pick a readable accent-text or on-accent pair from the system. Keep separate roles for brand, feedback and focus even when those roles share a hue on one theme.

A gradient can show a continuous scale if values and endpoints are labeled, or provide an atmosphere called for by the subject. A decorative wash behind every section weakens boundaries and makes text contrast unpredictable. For [translucent layers](../styles/Glassmorphism.md), keep the effect when it explains layering and use an opaque backing where content or meaning would otherwise depend on the backdrop.

For example, an archive with a pale violet identity could use that tint behind the collection title. In its processing queue, reserve emphasis for the selected or blocked records. Give selection a visible checkmark and blocked records a labeled reason. Check that the focus ring remains visible on both the plain and tinted surfaces. Changing the brand hue would do less for this task than separating the roles.

## Verify pairs and states

Check text and focus against their actual surfaces, including supported themes and variable media. Sample the least legible region under translucent text or controls. Use a stable backing when a moving crop can invalidate the pair. Apply the [contrast and input checks](Accessibility.md) to the result.

Place a selected item, an error and an ordinary item side by side with focus elsewhere. Check whether a label, symbol or shape still distinguishes each state without color. Then check that the focus indicator is visible when combined with selection or error. Tune each foreground and surface pair in dark mode and check the same task again, including hover, disabled and selected states.
