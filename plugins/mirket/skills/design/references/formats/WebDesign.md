# Web design

Use before creating or materially changing a website, web app or browser component. A redesign starts from the live baseline. For a known behavior-only repair, go to the matching [web pattern](WebPatterns.md) and [interaction check](../flows/CollectEvidence.md#check-an-interaction) directly.

## Define the web result

Name the route, person, task and point of completion. [Choose a reference](../flows/ChooseReference.md) and work with the site's actual content, approved assets, components and tokens. Establish the target browsers, viewport or container range, inputs and states. Keep improvements within the site's identity and existing user commitments.

| Surface | Design around | Verify in context |
| --- | --- | --- |
| Marketing or campaign | Lead with what the user gets. Choose a subject-specific detail, example, or approved visual that makes the offer concrete. Place proof next to the claim it supports. | A reader can describe the offer and reach its real action at desktop and narrow widths. |
| Editorial or learning | Give text a clear reading measure, sense of place and useful paths onward. Illustrate something the words alone do not show. | Open a deep link and read a dense section at narrow width. |
| Store or catalog | Show comparable information, availability and commitments where the choice is made. | Compare real items and reach a relevant empty or unavailable state. |
| App or workspace | Put the active task, data and feedback ahead of decoration. Reuse familiar navigation and controls; express identity through type, color, density and a meaningful detail. | Complete a real path and exercise its most consequential failure or recovery. |

Choose a list for a sequence, a table for exact comparisons or a [chart](DiagramDesign.md#compare-values-and-trends) for a pattern in quantities. Show units, period and missing data. Supply labels or other cues for information conveyed by color or hover. Mark simulated controls, placeholder assets and sample data.

## Open the guides that apply

Read the relevant sections before implementation. A narrowly scoped change can go straight to its row. Open more when the change introduces a separate decision or check.

| The change affects | Read and apply |
| --- | --- |
| Page structure, visual hierarchy, typography or a generic-looking design | [Composition](../concepts/Composition.md) for grouping and priority; [Typography](../concepts/Typography.md) or [Colors](../concepts/Colors.md) when those roles change. Use [Polish](../flows/Polish.md#remove-generic-styling) to replace a generic treatment. |
| A component, variant, theme or shared token | [Design Systems](../concepts/DesignSystem.md#specify-a-reusable-component) for relevant state combinations, system reuse and changes across callers. |
| Navigation, disclosure, dialog, popover or tab panel | [Web Patterns: navigation and overlays](WebPatterns.md#navigation-disclosure-and-overlays) and the [Accessibility](../concepts/Accessibility.md) checks for names, keyboard and focus. |
| Data entry, validation or choosing a value | [Web Patterns: forms and choices](WebPatterns.md#forms-and-choices) and [Interface States](../concepts/InterfaceStates.md) for pending submission and recovery. |
| Search, filters, lists, tables, sorting or bulk actions | [Web Patterns: collections and tables](WebPatterns.md#collections-and-tables) and [Interface States](../concepts/InterfaceStates.md) for empty, filtered, failed and stale results. |
| Async feedback, empty states, retries or permissions | [Interface States](../concepts/InterfaceStates.md) for state transitions, accessible feedback and data preservation. |
| Reflow, long labels, zoom or narrow containers | [Responsive](../concepts/Responsive.md) for content limits, ordering and overflow in context. |
| Animation, gestures or transitions | [Motion](../concepts/Motion.md) for purpose, interruption and reduced motion; [Gestures](../concepts/Gestures.md) for direct manipulation and alternate input. |
| A new browser capability or custom widget | [Web Patterns: platform support](WebPatterns.md#check-platform-support) for native choices, compatibility and fallbacks. |

## Make the first slice coherent

- Start with one representative screen or section using the real content and a hard case. Decide what leads, what the person does next and what shows that it worked. Keep controls, data and proof close to the decisions they serve. Use placeholders only where authorized and distinguish them from actual proof or working functionality.
- Give layout and styling a reason. Use space and common edges to group related items; add layers, borders, badges or motion only when they convey a useful distinction or express an approved direction. For a new direction, make one recognizable choice specific to the subject and carry it into the rest of the experience. Check that the product is recognizable beyond the opening view.
- Use a supported semantic element or established component. Reserve space for media before it loads. Check whether a delayed result, status label or replacement font moves the action someone is about to use. Check one slow or cold path if this change could introduce movement.

## Establish acceptance in the browser

- **Appearance.** For page or layout conclusions, capture the full page at the intended viewport and at least 2× native density. Use the complete component in context at native resolution for a local claim. Check what draws attention first, whether the reading order holds at a narrow width, what the design conveys about this product, and whether the last section is useful. Match baseline and revision. Include exact viewport states for overlays and sticky elements. Follow [Screenshot capture](../tools/Screenshot.md) when panels scroll independently or the renderer truncates the document.
- **Interaction.** Exercise the affected action through feedback and recovery. Check keyboard entry, focus visibility and return, zoom, narrow widths, reduced motion, invalid or missing data and the supported fallback as they apply. A dialog image can show a clipped button. Establish Escape dismissal and focus return with the keyboard.
- **Runtime.** Use the [browser](../tools/Browser.md) to narrow a visible failure with computed style, network status or page errors. Use [Playwright](../tools/Playwright.md) when repeatability, state isolation or traces help. Measure real operating conditions for performance claims. Report whether evidence comes from a component preview, simulated prototype or actual product path.

For a supplied source use [Figma](../tools/Figma.md) or [OpenPencil](../tools/OpenPencil.md) if that is how it can be inspected. An isolated state may use [Storybook](../tools/Storybook.md) or [Component Preview](ComponentPreview.md). Use [Mobile Design](MobileDesign.md) when device behavior governs the result. For substantial work, apply the [critique criteria](../flows/Critique.md) to the same evidence. Fix material problems within scope and recheck them before calling the design finished.

Return the working entry point or findings. Name the reference and the material decision it informed, what you verified in use, and any material gaps. Include useful captures and the editable sources when requested.
