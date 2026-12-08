# Typography

Use to give text a reading order, a voice and readable form at its actual size. Use [Typeface Design](../formats/TypefaceDesign.md) if the task is to produce a font.

## Assign type roles

Assign roles to display type, headings, body, labels and data. Make adjacent roles distinguishable by a few deliberate changes in weight, size, spacing or position. Give long text a comfortable measure and line height; keep dense labels readable. Test real scripts, weights, fallback fonts, long labels and text enlargement. Use tabular numerals when aligned values help comparison. Check the type at actual viewing size; a zoomed canvas hides reading problems.

Use an established face when it carries the identity. Introduce a display face only if its letterforms do work the brief needs, such as distinguishing the title of a publication from dense catalog entries. Check permitted use, available weights and glyph coverage before committing to it.

Use the project's type scale. If there is none, define roles from real samples at the intended size before adding new sizes or weights. A headline, paragraph, form hint and data value have different jobs. In long reading, adjust measure and line height together; in dense tools, keep controls and numbers scannable while preserving legibility and zoom. Treat line length, case and tracking as choices to verify on the actual typeface and language.

## Set a hierarchy with real content

- Start with a heading that names the subject and a sentence or action beside it. Set those with the roles already available. If an extra size, color or decorative face is the only thing distinguishing two roles, first try changing their position, spacing or weight. One family can carry all roles; a second earns its place when it does a distinct job that the first cannot do well.
- Give small text enough weight, space and [contrast](Colors.md#verify-pairs-and-states) to read as real content. A full-size section label can orient a reader returning to a manual; a tiny tracked label reading `FEATURES` above each heading consumes attention without helping anyone find a feature. Use case and typographic emphasis when they distinguish a real category or change the reading, and test the treatment in the actual language.
- Keep numbers, units and qualifiers in the same visual group. In an energy statement, make `410 kWh` and `previous billing period` easy to associate before trying a large display treatment. In a comparison table, use the precision the data warrants, align comparable values and preserve signs, units and the distinction between zero and missing. Overflow treatment and tabular digits cannot fix an inconsistent number format.

Read the page once as plain [content](Content.md) and once at the intended size. Repair duplicate roles, vague labels or missing qualifiers in the words before enlarging a heading to make it feel important.

## Check real text

For mixed scripts, inspect both glyph shaping and [directional isolation](Responsive.md#check-mixed-direction-content). Use the actual fallback fonts at the intended size.

Compare an ordinary sample, long text, and a dense or localized case at the target size. Watch widows, clipping, baseline drift, awkward wrapping and silent changes in fallback. Fix hierarchy using roles, measure and spacing before adding another typeface.

For a short headline on the web, try `text-wrap: balance` against ordinary wrapping at the first awkward width. Keep the natural wrap when it reads better or the feature is unavailable. Avoid hard-coded line breaks that split translated text. In a data row, check whether units, signs and decimals still belong to the correct value.

For a link inside prose, give it a visible resting cue. A native underline can follow every wrapped line; tune its thickness or offset with `text-decoration-thickness` and `text-underline-offset` instead of putting a border under the entire box. Check against the actual background, at zoom, and when focused. Preserve recognizable focus separately from the underline.

Inspect the same heading and nearby action during a cold font load and with the custom font blocked. If wrapping moves the action or clips a label, select a closer local fallback. When appropriate for the supported browsers, `font-size-adjust` can improve apparent size; font-face metric overrides can reduce line-box changes. Neither guarantees identical line breaks. Compare the rendered fallback and loaded state with zoom and real text.
