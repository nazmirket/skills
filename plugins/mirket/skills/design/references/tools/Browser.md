# Browser inspection

Use a direct browser to inspect a real render or exercise a short path. Use [Playwright](Playwright.md) when the path needs to be replayed.

1. Open the actual route or component fixture in an authorized environment. Identify build, data and state. Set the layout viewport and zoom separately from native capture density. Match theme, locale, motion and input to the use case. Use a safe fixture for mutations unless the live action is explicitly authorized.
2. Inspect the initial render and accessible controls. Wait for the state the user depends on. Reacquire controls after navigation, rerender or an opened dialog. Exercise the affected path through completion or recovery, including keyboard-only use where relevant. For reachability, use the actual input; a forced click or DOM fallback can bypass an overlay that blocks users. Observe focus, feedback and data persistence after each meaningful action.
3. For a visual finding, inspect the element and its context. For overflow, compare scroll width to client width and locate the first offending child. For unreadable text, inspect its rendered font and foreground against the actual background. For a blocked action, check hit targets, overlays, computed states or failed resources. Test near the content's breaking width, not just preset phone and desktop labels.
4. For a visual finding, [capture the surface the claim covers](Screenshot.md): the whole page for layout, or the component in context for a local detail. For a behavior-only finding, report the input and observed result.
5. Return the actual steps, expected and observed result, evidence paths and environments covered. Identify what device emulation simulated. For a physical keyboard, touch, safe-area, assistive technology or performance claim that depends on the device, use that environment or state the gap.

## Check loading and support

1. Use a fresh cache or browser context with a representative network profile. Open the route directly at the relevant sizes. In the network panel check when the critical request starts and which source the browser chooses. Use a performance trace where available to connect movement to a late font, asset or response. A layout shift event shows which elements moved; inspect what caused them to move.
2. In an authorized environment, delay or block the specific response under test. Exercise the action while it is pending and after recovery. For deferred content, include the last affected section, a direct link to it if supported, and the media fallback. Confirm the final asset or intentional error in the actual slot. Disable any overrides when the case is complete.
3. Use a supporting target to exercise the enhancement. If a target lacks the feature, exercise the base in that environment. If it is unavailable or only the base needs inspection, disable the enhancement in the project preview and exercise the same action, including focus and recovery. Record the version and whether you used an environment without feature support or a simulated base path.

## Capture without a test runner

In Chromium DevTools, open the device toolbar, choose the responsive dimensions and select the device type appropriate for the task. Under its options, enable the device pixel ratio control and set it to 2 or higher. Check the actual value with `window.devicePixelRatio`. Once the page is ready, use the toolbar’s full-size screenshot command. Save the downloaded PNG, check both dimensions against the measured document and inspect the footer and any deferred sections. Use the equivalent full-page export in another browser when it meets the same requirements.
