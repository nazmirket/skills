# Web interface patterns

Choose the element and behavior before styling the control. Start with an established accessible project component or the simplest native element that matches the task. Use [Accessibility](../concepts/Accessibility.md#check-the-applicable-standard) for the applicable requirements and [Interface States](../concepts/InterfaceStates.md) for async and recovery decisions.

## Controls, focus and touch

| Decision | Use | Avoid | Check in use |
| --- | --- | --- | --- |
| Destination or action | Use `<a href="/orders">` for a destination and `<button>` for an action; use `type="button"` inside forms when it must not submit. Name an icon-only button for its action, such as `Copy order number`, and hide the decorative icon from assistive technology. | A clickable `<div>` or an anchor with `href="#"` that only runs a command. An icon whose tooltip is its only name. | Follow the link in a new tab; activate the button with Enter and Space. Check the names of repeated row actions in context. Native controls already handle keyboard activation. |
| Pressed, selected or unavailable | Use `aria-pressed` with a stable action label for a toggle button, or use a native choice control. Use native `disabled` when the control should be unavailable to focus and activation; give a nearby reason when helpful. If an unavailable action must stay in the tab order, `aria-disabled="true"` communicates state and the code must prevent activation through every path. | Renaming a pressed `Pin` toggle to `Unpin` while retaining `aria-pressed`; drawing a disabled-looking action that still fires. Disabling an input whose value must be submitted; disabled fields are omitted. | Exercise the on and off states, an unavailable state, and re-enabling. Confirm the label and state agree, focus stays useful, and the final form payload still contains the required values. |
| Keyboard focus | Keep the browser indicator or replace it with a distinct `:focus-visible` treatment. Put `scroll-padding-block-start` or `scroll-padding-block-end` on the scroller when sticky chrome obscures its view; use `scroll-margin-block-start` for a particular fragment target. | Clearing the outline for mouse users without a keyboard replacement; using only a shadow for an indicator that disappears in forced colors; a sticky footer that covers the active row. | Tab and Shift+Tab across panel edges, at zoom and with sticky controls present. Check the indicator against the surrounding surface and in forced colors when supported. |
| Overlapping interaction states | Let hover or active treatments supplement a recognizable resting control. Keep the error, selection or pending cue visible when focus or hover also applies. | Using the same border color and weight for focus and invalidity; revealing that text is a link only when a pointer hovers. | Focus an invalid field and hover a selected item. Verify each state remains distinguishable. Use the same control without a hover-capable pointer. |
| Pointer and touch | Make the clickable area larger than a small glyph when needed. Give adjacent targets room and use the label as part of the target for native checkboxes or radios. Keep row actions reachable without hover. | Two adjacent icon glyphs that are also the entire hit area; a menu you can reveal only by hovering; page-wide CSS that blocks normal pinch zoom or scrolling. | Tap the edges of neighboring targets and a long, wrapped label. Switch between touch and mouse on a hybrid device. Try zoom and native scrolling before and after the component opens. |

For custom horizontal dragging on a vertical page, start with ordinary scrolling and a visible tap/click and keyboard alternative. If direct manipulation needs it, declare `touch-action: pan-y pinch-zoom` on the drag surface before input begins; the browser can still take vertical pan or pinch and cancel the pointer sequence. Leave ordinary controls at their native defaults unless there is a measured problem. If a nested vertical scroller should stop scroll chaining, try `overscroll-behavior-y: contain` on that scroll container and test its boundaries and any affected browser gestures. Avoid changing the root scroll behavior just to fix one panel. Follow [Gestures](../concepts/Gestures.md) for cancellation and commitment; a keyboard alternative alone does not provide a tap alternative.

## Navigation, disclosure and overlays

### Make destinations addressable

Use real destinations for page and section navigation. Give site navigation a recognizable landmark, name repeated navigation landmarks by purpose, and pair the visible current-page cue with `aria-current="page"`. For repeated page chrome, provide a keyboard-reachable skip link to the main content. Site navigation with subgroups usually needs links and disclosure buttons; reserve application menu semantics for widgets that implement the menu keyboard contract.

```html
<a href="#main-content">Skip to main content</a>
<nav aria-label="Workshop">
  <a href="/orders" aria-current="page">Work orders</a>
  <a href="/equipment">Equipment</a>
</nav>
<main id="main-content" tabindex="-1">
  <h1>Work orders</h1>
</main>
```

If the skip link is visually hidden at rest, reveal it on keyboard focus. Activate it and verify that the next Tab continues in the main content rather than returning to the navigation.

Put state in the path, query or fragment if reload, sharing or browser history should restore it: for example, `/orders?status=open&page=2` and `/handbook#return-an-item`. Leave drafts, private values and transient UI such as hover or a pending dialog out of the URL. Add a history entry for a meaningful committed change; replace intermediate state when Back should skip it. For client-side routes, update the page title and choose where focus and scroll should land. A new task may start at its heading; returning to a list should recover its filter, scroll and prior row when still available. Keep focus in the search control during in-place filtering.

**Check:** Paste the URL in a fresh tab, reload, follow a row link and go Back and Forward. Verify the filter and current-page cue, focus and scroll restoration, and that a fragment heading clears any sticky header. Try a missing record or retired filter value; show an understandable unavailable view or an explicitly reset filter. A URL that changes on click but cannot be loaded directly is a broken destination.

### Match the interaction to its scope

Use [disclosure, dialogs, popovers and tabs](WebOverlays.md) to choose whether the background stays operable, where focus goes and what dismisses the surface.

#### Check modal scroll and dismissal

An inert background can still scroll. [Test scroll boundaries, nested Escape and focus return](WebOverlays.md#check-modal-scroll-and-dismissal) in the target browser.

## Forms and choices

Use [forms and choices](WebForms.md) for input semantics, error recovery, selection and submission. Check the actual payload after correction.

## Collections and tables

Use [collections and tables](WebCollections.md) for filtering, sorting, bulk actions and virtualization. Verify record identity as results change.

## Check platform support

1. Establish the project's minimum supported versions, including any relevant mobile browsers or embedded WebViews. Check the exact attribute, method, selector or value in MDN compatibility data or Web Platform Baseline. Support for `<dialog>` does not imply support for `closedby` or `commandfor`; support for popovers does not imply support for every dismissal mode or CSS anchor positioning.
2. Keep the essential task in the base path. A basic dialog trigger can call `showModal()` where that method is supported; opt into declarative `commandfor` and `command` only for supported target behavior. Use one activation path per browser. Where modal support is missing, use the project's tested modal component or a dedicated confirmation page with the same consequences. For nonmodal help, an inline disclosure or link can be enough when popovers or their positioning are unavailable.
3. Gate optional changes using the exact CSS declaration in `@supports` or the appropriate DOM capability when it distinguishes the behavior needed. If support differs for a particular pseudo-element, combination or device input, use the base path until behavior is verified. Ordinary navigation, usable content and focus must survive if an optional effect cannot run. See [layout choices](WebLayout.md#choose-where-layout-adapts) for a wrapping base and component-size enhancement.
4. [Exercise both paths](../tools/Browser.md#check-loading-and-support): test a target with the enhancement and test the base when the feature is missing or disabled. A disabled enhancement shows what the base delivers; it does not establish that an untested engine or version runs the base correctly.
