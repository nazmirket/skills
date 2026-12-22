# Web interface patterns

Choose the element and behavior before styling the control. Start with an established accessible project component or the simplest native element that matches the task. Use [Accessibility](../concepts/Accessibility.md#check-the-applicable-standard) for the applicable requirements and [Interface States](../concepts/InterfaceStates.md) for async and recovery decisions.

## Controls, focus and touch

| Decision | Implementation and failure check |
| --- | --- |
| Destination or action | Use `<a href="/orders">` for navigation and `<button>` for commands. Set `type="button"` for non-submit buttons in forms. Give icon buttons an action name and hide decorative icons. Test opening links in a new tab, activating buttons with Enter and Space, and distinguishing repeated row actions. |
| Toggle or unavailable action | Keep a stable label with `aria-pressed`, or use a native choice control. Native `disabled` removes a field from submission and focus. To keep an unavailable action focusable, set `aria-disabled="true"` and block every activation path in code. Verify on, off, disabled and re-enabled states and the final payload. |
| Keyboard focus | Preserve the browser indicator or supply a visible `:focus-visible` replacement. Shadows alone can vanish in forced colors. Use `scroll-padding-block-start` or `scroll-padding-block-end` on a scroller for sticky chrome, `scroll-margin-block-start` on a fragment target. Tab both ways across edges at zoom. |
| Overlapping states | Focus an invalid field and hover a selected item. Check that both cues remain distinct. Can someone recognize and use the resting control without hover? |
| Touch | Enlarge small hit areas, separate adjacent targets and associate labels with checkboxes and radios. Tap neighboring edges and wrapped labels. Verify row actions, scrolling and pinch zoom without a mouse. |

For horizontal dragging on a vertical page, provide tap and keyboard alternatives. Where needed, set `touch-action: pan-y pinch-zoom` on the drag surface before input. A browser pan or pinch can cancel the pointer sequence; [handle cancellation](../concepts/Gestures.md). To stop scroll chaining in a nested panel, try `overscroll-behavior-y: contain` on that scroller. Check both edges and affected browser gestures before changing root behavior.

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
