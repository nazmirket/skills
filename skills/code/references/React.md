# React

Confirm the React version and renderer, SSR or hydration setup, and existing state and data conventions. Use the framework guide when it owns fetching, caching or routing.

- Build components around clear data ownership. Keep the smallest state needed; calculate filtered or formatted values during render when possible. Move state to the nearest common owner when siblings must agree. Use a stable domain key for item identity; do not use a changing index for reorderable rows.
- Keep render pure. Put actions caused by a click or submission in handlers. Use effects to synchronize with an external system; pair subscriptions or imperative widgets with cleanup and handle stale responses. Do not use an effect to mirror props or create a loop between state variables.
- Handle pending, empty, and error states close to the surface that can explain or recover from them. When hydrating, match the first client render to the server output. For modules or components evaluated on the server, keep browser-only reads out of module initialization and render. Read browser state in an event handler or after mount, or use the framework's client-only rendering mechanism when needed.
- Measure a slow interaction before adding memoization. Prefer removing unnecessary work, narrowing state ownership, or reducing rerender scope where a profile supports it. Check compiler and framework settings before prescribing a blanket memo pattern.

## Make components easier to change and measure

- Check where the wait starts. If a dashboard loads its account summary and only then requests an independent activity feed, trace both start times before tuning renders. Start independent reads together at their shared owner when allowed, preserving cancellation, failure isolation and loading states. Keep a dependent or permission-gated read behind its prerequisite. Compare time to usable content under the same cache and network conditions.
- Preserve ownership of controlled and uncontrolled state. Extract a custom hook for a cohesive lifecycle or repeated behavior, and return just what the consumer needs. Test visible transitions rather than calls to internal hooks.
- Use a reducer when multiple events mutate a coordinated state and the transitions need a readable place to live. Keep it deterministic. Keep broad context or shared stores for state with real cross-tree consumers; check updates against the existing selectors and memoization model.
- Use the React Profiler and a browser performance trace when rendering appears slow. Separate rerenders from DOM, network and asset work, and compare the same interaction before and after. Prefer a narrow state owner or simpler render path before introducing cache and identity concerns.

Verify a real transition, reordered list or changed props as applicable; inspect console hydration warnings when supported. Exercise behavior through accessible controls using the existing test stack.

For an existing GSAP integration, use the [two-instance remount example](GSAPReact.md) to check selector scope and cleanup of animations started by event handlers.
