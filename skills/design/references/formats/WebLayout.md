# Web layout and loading

Use when space, browser chrome or loading changes what people can read and use. Start with the project's content and [reflow requirements](../concepts/Responsive.md). Keep a usable base independent of optional CSS and media.

## Choose where layout adapts

| Decision | Use | Avoid | Check in use |
| --- | --- | --- | --- |
| Fit content within a row or grid | Let flex or grid resolve width in CSS. Let a label wrap beside a fixed action, or let records flow into fewer columns before the content collides. Keep DOM order meaningful. | A resize handler that recalculates basic columns; CSS `order` or grid placement that puts visible steps in a different sequence from Tab and reading order. | Narrow the real container until its longest supported label wraps. Continue to the end of the task with Tab, and verify an action or identifier is not lost when the grid changes. |
| Adapt an entire page shell | Use a viewport query for a change that depends on the page, such as inline navigation becoming a disclosure. Switch where links and content stop fitting. | Selecting a breakpoint by phone brand or inferring the available input from viewport width. | Test just below and above the actual break, with enlarged text. Resize while the disclosure is open and verify the resulting navigation and focus. |
| Reuse one component in differently sized slots | Give it a complete wrapping or stacked base. Use a named size container on an outer element whose available width comes from its parent, then query that container to rearrange its descendants. | Using a viewport query on a card that also appears in a sidebar, or hiding the only price or action in the narrow variant. | Render the same card in the sidebar and main column at the same viewport width. Disable the enhancement and complete the task in the base. |
| Fit around browser and device chrome | Allow zoom with `width=device-width, initial-scale=1`. For an intentional edge-to-edge surface, account for safe-area insets in its padding as applicable. Prefer content that can exceed the viewport to fixed-height wrappers. Use `svh` if a viewport-height region should fit while browser bars are expanded, or `dvh` if it should follow changes to the visible viewport from browser chrome. | Clipping a form in `height: 100vh`, setting a page-level overflow rule to conceal a layout defect, or expecting viewport units to solve on-screen keyboard occlusion by themselves. | On the target mobile browser, rotate, expand and collapse the browser bars, focus the last field and open the on-screen keyboard. Verify that people can still read the field and scroll to the action. |

For example, the same work-order card can keep its details and action stacked when space is tight. Its host supplies the available width. The named query enhances only the arrangement, so ignoring it in an older browser still leaves an operable card.

```css
.order-slot { container: order-slot / inline-size; }
.order-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}

@container order-slot (min-inline-size: 26rem) {
  .order-card {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: start;
  }
}
```

Use `.order-slot` on a wrapper and `.order-card` on its descendant with details first and the action second. Set the threshold from the actual content, including translated labels. If controls or long identifiers still overflow, trace the first item that cannot shrink using the [responsive debugging guidance](../concepts/Responsive.md#choose-how-the-layout-adapts).

If the page intentionally uses `viewport-fit=cover`, keep ordinary padding as a base for edge controls. For example, follow the default bottom padding on a fixed action bar with `padding-bottom: max(1rem, env(safe-area-inset-bottom, 0px))`. Use the fallback that preserves access when dynamic viewport units or safe-area insets are unavailable.

## Size and load media

| Decision | Use | Avoid | Check in use |
| --- | --- | --- | --- |
| An image is essential on arrival | Make the image discoverable in initial HTML and allow it to load eagerly. Consider `fetchpriority="high"` for the measured Largest Contentful Paint (LCP) image. Supply responsive candidates when the rendered size varies. | Lazy-loading the likely LCP image, waiting for a script to add it, or giving every carousel image high priority. | In a cold load, inspect which element actually supplies LCP and when its request starts. Repeat at a narrow width, where the candidate can change. |
| An image or embed is secondary and initially offscreen | Give the browser a box before loading: intrinsic `width` and `height` for images, or a predictable aspect-ratio wrapper for a framed embed. Use `loading="lazy"` where deferral makes sense; let unsupported browsers load it normally. | A zero-height slot that expands after a request, or using the page load event as proof that deferred media is ready. | Delay the resource and scroll to it. Verify the placeholder width, final asset and stable position of nearby controls. Check the last deferred item as well as the first. |
| A crop or source changes with size | Use `srcset` and an accurate `sizes` expression to fit the same composition to different slots. Use `<picture>` when the composition itself changes. Reserve the right aspect ratio for each crop, using source dimensions where supported or a matching CSS slot. | Using desktop dimensions for a taller mobile crop, or transferring the largest file for every slot. | Inspect the chosen source and the visible crop at narrow and wide sizes. Check geometry before the download completes and after the image decodes. |
| A resource is missing or fails | Keep informative text or an equivalent path available, such as useful image alt text or a link to a transcript. Give an iframe a title that identifies its content and keep a usable alternative outside it. | Making the only booking link a hotspot in an image, or leaving an iframe-sized blank gap with no explanation or alternative. | Block the image or embed request in a test. Read the remaining content and complete the intended task. Use [Image](../concepts/Image.md) for what the content and its alternative need to convey. |

Example: the lead photo sits in a single column with 1rem gutters on each side and fills its slot up to 42rem. Keep the ratio with `max-inline-size: 100%; block-size: auto`; set the lead image's inline size to `min(100%, 42rem)`. The slot reaches 42rem at a 44rem viewport, so the `sizes` below accounts for the gutters. Recompute it if that slot changes. Omit the high-priority hint if measurement identifies a different LCP element.

```html
<img src="/images/repaired-chair-1280.jpg"
     srcset="/images/repaired-chair-640.jpg 640w, /images/repaired-chair-1280.jpg 1280w"
     sizes="(min-width: 44rem) 42rem, calc(100vw - 2rem)"
     width="1280" height="720" fetchpriority="high"
     alt="Repaired oak chair with the new seat fitted">

<img src="/images/seat-joint.jpg" width="800" height="600" loading="lazy"
     alt="Close-up of the reinforced seat joint">
```

## Keep content stable as it arrives

- **Reserve the space the response needs.** Keep a summary's label and actions in place as a count updates; use a placeholder when the structure is known. When unknown content arrives above an active task, reserve its area or offer an explicit update instead of inserting a changing banner above the control the person is about to press. Check the pending, success and failure presentations with realistic strings and narrow widths.
- **Render the useful base first.** A tutorial step and its caption can be present in ordinary flow, then optionally animate into view. Avoid hidden initial states that depend on a scroll observer or an animation event to reveal the only controls. Check a direct link beyond the first viewport, keyboard navigation, reduced motion and failure of the specific enhancement. Use [Motion](../concepts/Motion.md#preserve-state-during-interruption) for when the effect serves the task.
- **Separate loading from rendering.** If traces identify costly offscreen layout or paint, try `content-visibility: auto` on a self-contained below-the-fold section and reserve an estimated block size with `contain-intrinsic-block-size`, for example `auto 24rem`. This can defer rendering work; use actual loading controls for requests. [Check both declarations](WebPatterns.md#check-platform-support) and let the section render normally without them. Check find-in-page, keyboard access, direct anchors and scrollbar stability before keeping the optimization.
- **Check before and after the change.** Use a cold run with delayed media, a [late font](../concepts/Typography.md) and delayed data as applicable. Follow the main action and then scroll through affected sections. Record the first visible movement and confirm the affected element, what preceded it and which request or update caused it. A Cumulative Layout Shift (CLS) result and a stable-looking final screenshot are different evidence: observe whether content moves under the user's pointer or focus even when a metric excludes a shift. See [browser loading checks](../tools/Browser.md#check-loading-and-support).
