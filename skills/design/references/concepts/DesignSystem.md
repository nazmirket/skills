# Design systems

Use for shared tokens, component rules, variants, themes and guidelines that need to survive reuse.

## Define rules in use

Keep one authoritative home for repeatable decisions. Name shared roles by the job they do, and point them at the existing values or tokens. Add a component-level override only when the exception is intentional, used and costly to express otherwise. A small site may need a handful of shared variables and native controls. Use the project's existing design system where it solves the same problem.

Document when a rule is global, when a product surface may vary it and which existing uses a change affects. Prefer a local repair over changing a global token to correct one outlier. Favor gradual adoption through representative cases over rebuilding every surface for symmetry.

## Specify a reusable component

- Start from the component's job. Identify its essential parts, optional content, supported variants and when to choose another control. Use existing primitives and semantic tokens where they express the same purpose. Add a variant when an actual use needs it; avoid an option for every possible visual combination.
- Define the behavior with its presentation: accessible name, inputs, focus, defaults, state changes and recovery. Specify the combinations people encounter. An invalid field still needs visible focus, a busy control needs feedback without losing its place, and selection must remain recognizable on hover. State which treatment takes priority when they compete.
- Inspect the component where it will be used. Check one representative caller and the tightest supported container or most demanding state. If changing a shared token or default, also check a contrasting caller, especially in the other supported theme. Keep meaningful examples in the existing story or component documentation when it helps future callers.

**Worked example.** The same document download appears in a receipt and in a dense export history. Both need a document name, a clear download action when ready, and an explanation when the file is preparing or failed. Reuse the action and status behavior; let the receipt and table own their layout. An option like `compactBlueBusy` mixes spacing, theme and behavior that callers should not have to coordinate. Specify when the download becomes available and what retains focus if the status changes, then check a long filename in the table and a failed export with a retry. Check the focus and status roles on the actual backgrounds in both themes.

## Apply themes and carry identity across media

A theme maps roles to an intentional set of treatments. Define foreground, surface, action, focus, feedback and data roles together. Test their applied combinations with real content and imagery in each supported theme, including selected, busy, invalid and disabled states. A beautiful palette sample can fail when used for small text, over an image or on an alternate layer.

Use the same recognizable ideas across media without freezing their geometry: an editorial voice, particular use of color and recurring image treatment can survive a compact product view, a slide and a poster. Let the medium determine density, scale, crop and interaction. Keep wording consistent where it refers to the same thing, and adapt tone to the moment.

Deliver only the guidance someone needs to repeat the result: intent, roles and locations, relevant component examples, exceptions, and editable assets when requested. Show at least one real application and state which themes, sizes or asset uses remain unverified.

## Validate the system in use

When tokens move between tools, follow one semantic alias through export and import. This example gives the focus ring a color type and a reference to the palette.

```json
{
  "palette": {
    "ink": {"$type": "color", "$value": {"colorSpace": "srgb", "components": [0.12, 0.18, 0.34]}}
  },
  "focus": {
    "ring": {"$type": "color", "$value": "{palette.ink}"}
  }
}
```

Change the referenced color in one theme and inspect the focused control in each supported theme. Check the recipient's exported token still contains the alias and type when editability is part of the handoff. Flattening the alias to its current color loses that relationship.
