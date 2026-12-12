# Web design

Use before creating or materially changing a website, web app or browser component. For refinement of an existing direction, start with the live baseline and [Polish](../flows/Polish.md). For a known behavior-only repair, use the matching [web pattern](WebPatterns.md) and [focused interaction check](../flows/CollectEvidence.md#check-an-interaction).

## Define the web result

Name the route, person, task and point of completion. [Choose a reference](../flows/ChooseReference.md) and work with the site's actual content, approved assets, components and tokens. Establish the target browsers, viewport or container range, inputs and states. Keep improvements within the site's identity and existing user commitments.

| Surface | Design around | Verify in context |
| --- | --- | --- |
| Marketing or campaign | Lead with what the user gets. On a repair service page, a captioned example of the actual work can support the promise beside the booking link. | Find the offer and reach booking at wide and narrow widths, including when the example media fails. |
| Editorial or learning | Use a grid to align material that belongs together, such as a repair tutorial, its captions and its notes. Set the reading order before placing them in columns; when they stack, the notes still belong beside the step they explain. | Open a link to a middle step and read it at narrow width and with any optional reveal disabled. |
| Store or catalog | Show comparable information, availability and commitments where the choice is made. | Compare real items, filter to no matches and restore results. Try an unavailable item without losing the comparison. |
| App or workspace | Put the active task, data and feedback within reach. Use compact rows for scanning related requests or a wider detail view when resolving one request. Reuse familiar navigation and controls. | Complete one request and recover from a failed action with input and position intact. |

Choose a list for a sequence, a table for exact comparisons or a [chart](DiagramDesign.md#compare-values-and-trends) for a pattern in quantities. Show units, period and missing data. Supply labels or other cues for information conveyed by color or hover. Mark simulated controls, placeholder assets and sample data.

## Open the guides that apply

Read the relevant sections before implementation. A narrowly scoped change can go straight to its row. Open more when the change introduces a separate decision or check.

| The change affects | Read and apply |
| --- | --- |
| Existing UI feels generic, inconsistent or unfinished | [Polish](../flows/Polish.md) to ground the change, [Interface Finish](../concepts/InterfaceFinish.md) for details and [matched review](../flows/Critique.md#judge-a-polish-pass) to verify what improved and what survived. |
| Page structure, visual hierarchy or text roles | [Composition](../concepts/Composition.md) for grouping and priority; [Typography](../concepts/Typography.md) or [Colors](../concepts/Colors.md) when those roles change. |
| An offer, section sequence, action label or recovery copy | [Content and interface copy](../concepts/Content.md) for the facts and words that support the next decision. |
| A component, variant, theme or shared token | [Design Systems](../concepts/DesignSystem.md#specify-a-reusable-component) for relevant state combinations, system reuse and changes across callers. |
| Buttons, links, focus rings, hit areas or touch | [Web Patterns: controls, focus and touch](WebPatterns.md#controls-focus-and-touch) and [Accessibility](../concepts/Accessibility.md) for applicable criteria. |
| Accessible names, reading order, live feedback, zoom or assistive technology | [Accessibility: check the applicable standard](../concepts/Accessibility.md#check-the-applicable-standard) and the affected pattern for task-level verification. |
| Navigation, deep links, disclosure, dialog, popover or tab panel | [Web Patterns: navigation and overlays](WebPatterns.md#navigation-disclosure-and-overlays) for the element, keyboard contract and state that belongs in the URL. |
| Data entry, validation or choosing a value | [Web Patterns: forms and choices](WebPatterns.md#forms-and-choices) for input attributes, feedback and recovery. |
| Search, filters, lists, tables, sorting or bulk actions | [Web Patterns: collections and tables](WebPatterns.md#collections-and-tables) and [Interface States](../concepts/InterfaceStates.md) for empty, filtered, failed and stale results. |
| Async feedback, empty states, retries or permissions | [Interface States](../concepts/InterfaceStates.md) for state transitions, accessible feedback and data preservation. |
| Grid, wrapping, zoom, sticky chrome or narrow containers | [Web Layout: where layout adapts](WebLayout.md#choose-where-layout-adapts) for CSS choices and fallbacks; [Responsive](../concepts/Responsive.md) for content limits and ordering. |
| Images, embeds, deferred content or layout shifts | [Web Layout: size and load media](WebLayout.md#size-and-load-media) and [stable layout](WebLayout.md#keep-content-stable-as-it-arrives) for the loading order, reserved space and a slow-path check. |
| Animation, gestures or transitions | [Motion](../concepts/Motion.md) for purpose, interruption and reduced motion; [Gestures](../concepts/Gestures.md) for direct manipulation and alternate input. |
| A new browser capability or custom widget | [Web Patterns: platform support](WebPatterns.md#check-platform-support) for native choices, compatibility and fallbacks. |

## Make the first slice coherent

- Start with one representative screen or section using the real content and a hard case. Decide what leads, what the person does next and what shows that it worked. Keep controls, data and proof close to the decisions they serve. Use placeholders only where authorized and distinguish them from actual proof or working functionality.
- Give layout and styling a reason. Use space and common edges to group related items; add layers, borders, badges or motion only when they convey a useful distinction or express an approved direction. For a new direction, make one recognizable choice specific to the subject and carry it into the rest of the experience. Check that the product is recognizable beyond the opening view.
- Identify one alternate state that could break this slice before building it. For example, take the same booking link through a slow, missing or tall image and check that its position still feels predictable. An isolated preview can expose the layout; verify route, data and navigation in the product when the claim depends on them.

## Establish acceptance in the browser

- **Appearance.** Capture the full page at the intended viewport for layout conclusions, or the complete component in context for a local claim. Prefer native 2× or greater for detail; reproduce scale-specific issues at the affected density. Check what draws attention first, whether the reading order holds at a narrow width, what the design conveys about this product, and whether the last section is useful. Match baseline and revision. Include exact viewport states for overlays and sticky elements. Follow [Screenshot capture](../tools/Screenshot.md) when panels scroll independently or the renderer truncates the document.
- **Interaction.** Exercise the affected action through feedback and recovery. Check keyboard entry, focus visibility and return, zoom, narrow widths, reduced motion, invalid or missing data and the supported fallback as they apply. A dialog image can show a clipped button. Establish Escape dismissal and focus return with the keyboard.
- **Runtime.** Use the [browser](../tools/Browser.md) to narrow a visible failure with computed style, network status or page errors. For loading or a new capability, [exercise the base and delayed paths](../tools/Browser.md#check-loading-and-support). Use [Playwright](../tools/Playwright.md) when repeatability, state isolation or traces help. Measure representative operating conditions for performance claims. Report whether evidence comes from a component preview, simulated prototype or actual product path.

For a supplied source use [Figma](../tools/Figma.md) or [OpenPencil](../tools/OpenPencil.md) if that is how it can be inspected. An isolated state may use [Storybook](../tools/Storybook.md) or [Component Preview](ComponentPreview.md). Use [Mobile Design](MobileDesign.md) when device behavior governs the result. For substantial work, apply the [critique criteria](../flows/Critique.md) to the same evidence. Fix material problems within scope and recheck them before calling the design finished.

Return the working entry point or findings. Name the reference and the material decision it informed, what you verified in use, and any material gaps. Include useful captures and the editable sources when requested.
