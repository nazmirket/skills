# Web design

For an existing interface, start from the running surface. For a known behavior fix, jump to the affected pattern below and [replay the interaction](../flows/CollectEvidence.md#check-an-interaction). For visual refinement use [Polish](../flows/Polish.md).

## Define the web result

Identify what the visitor should be able to do and how they know it worked. Use the site’s actual content, assets and components. [Choose a reference](../flows/ChooseReference.md) for unresolved choices.

| Surface | Deciding check |
| --- | --- |
| Campaign | Can someone find the offer, its evidence and the action even if the hero image fails? |
| Editorial | Enter midway through a narrow page. Do steps, captions and notes still read in order? |
| Catalog | Compare availability and commitments, reach zero matches and restore results without losing the comparison. |
| Workspace | Complete a task, then recover from a failed action with input and position intact. |

Use a list for sequence, a table for exact comparison or a [chart](DiagramDesign.md#compare-values-and-trends) for trends. Show units, period and missing values. Provide alternatives to color and hover cues.

## Open the guides that apply

Follow the row that addresses the open decision. Reuse matching guidance already in context.

| Decision | Guide |
| --- | --- |
| Generic styling or inconsistent details | [Interface finish](../concepts/InterfaceFinish.md) · [matched review](../flows/Critique.md#judge-a-polish-pass) |
| Hierarchy and reading order | [Composition](../concepts/Composition.md) · [typography](../concepts/Typography.md) · [color](../concepts/Colors.md) |
| Offer, sequence, labels or recovery copy | [Content](../concepts/Content.md) |
| Shared variants, themes or tokens | [Component contracts](../concepts/DesignSystem.md#specify-a-reusable-component) |
| Buttons, links, focus and touch | [Controls and hit areas](WebPatterns.md#controls-focus-and-touch) |
| Accessible names, zoom, announcements or assistive technology | [Applicable standard](../concepts/Accessibility.md#check-the-applicable-standard) |
| Navigation, deep links or history | [Addressable destinations](WebPatterns.md#make-destinations-addressable) |
| Disclosure, dialog, popover or tabs | [Overlays and panels](WebOverlays.md) |
| Input, selection or validation | [Forms and choices](WebForms.md) |
| Search, filters, lists, tables or bulk actions | [Collections](WebCollections.md) |
| Empty, stale, pending, denied or failed states | [Feedback and recovery](../concepts/InterfaceStates.md) |
| Grid, wrapping, sticky regions or narrow containers | [Layout](WebLayout.md#choose-where-layout-adapts) · [responsive order](../concepts/Responsive.md) |
| Images, embeds or layout shifts | [Loading media](WebLayout.md#size-and-load-media) · [stable layout](WebLayout.md#keep-content-stable-as-it-arrives) |
| Animation or direct manipulation | [Motion](../concepts/Motion.md) · [gestures](../concepts/Gestures.md) |
| New capability or custom widget | [Platform support and fallbacks](WebPatterns.md#check-platform-support) |

## Make the first slice coherent

Try the main task with real content and one difficult state. Keep proof and controls near the choice they support. Mark simulated behavior and sample data. For example, check whether a booking action stays predictable when its image loads slowly, changes height or fails.

Group with space and alignment. Use layers, borders, badges or motion where they clarify a distinction or express the identity. Carry a subject-specific choice beyond the opening view.

## Establish acceptance in the browser

- **Appearance:** compare matched [captures](../tools/Screenshot.md) at the relevant widths. Inspect the full surface for layout or the component in context for a local change. Include the exact viewport for sticky and overlay states. Check what leads, what survives reflow and whether the last section contributes.
- **Interaction:** exercise the action through feedback and recovery. Check affected inputs, keyboard focus, zoom, reduced motion and supported fallbacks. For Escape dismissal, observe both closure and focus return.
- **Runtime:** isolate failures with [browser evidence](../tools/Browser.md). Compare [base and delayed paths](../tools/Browser.md#check-loading-and-support) under representative conditions. Use [Playwright](../tools/Playwright.md) for repeatable traces.

Inspect supplied sources in [Figma](../tools/Figma.md) or [OpenPencil](../tools/OpenPencil.md) as appropriate. Distinguish [Storybook](../tools/Storybook.md) or [component previews](ComponentPreview.md) from verified product behavior. Check [device-specific behavior](MobileDesign.md) on the relevant target. Reuse observations for [critique](../flows/Critique.md), recheck fixes and report remaining gaps.
