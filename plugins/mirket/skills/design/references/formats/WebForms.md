# Forms and choices

| Decision | Use | Avoid | Check in use |
| --- | --- | --- | --- |
| What the field accepts | Put a persistent `<label>` on the control and a meaningful `name` in the payload. Use an appropriate `type` and `autocomplete` token for recognized input purposes. Use `inputmode` to suggest a keyboard without changing the value type. | A disappearing placeholder label; a number spinner for a postal code or identifier; blocking paste or blanket `autocomplete="off"`. | Click or tap the label. Paste a value with leading zeros or a localized format where valid. Exercise autofill and password managers where relevant, including any code step. |
| When to show an error | Use native constraints where they fit and validate again on the server. Avoid warning about incomplete input as the person starts to type. `:user-invalid` can enhance styling after interaction; visible text and the programmatic association supply the actual error. | Red `:invalid` borders on untouched fields; an error conveyed only by color; a client-valid value that can fail silently on the server. | Start with empty fields, type a partial value, submit invalid data, then correct it. Simulate a server rejection with a client-valid value. Check the hint remains and the corrected field loses the stale error. |
| How to reach and fix errors | Put a specific message by each control and associate it with `aria-describedby`. On a custom error, mark the field with `aria-invalid="true"`. Use the first invalid field for short forms or a focused, linked summary for long ones when it improves recovery. | Resetting the form, sending focus to the top without an explanation, or putting a disappearing toast in place of a field error. | Submit two errors and one valid value. Follow a link from the summary, fix one error, resubmit and verify that the other error is still reachable and the valid value survives. |
| How to choose | Use checkboxes for independent choices, radios for one choice in a labelled group (`<fieldset>` and `<legend>`), and a native select for a straightforward picker. Use a tested combobox when search or editing is useful. | A list of styled `<div>` elements that looks like a select but lacks its keyboard or touch behavior. | Check label activation, arrow navigation and a choice with a long label. For a combobox, type, move the active suggestion, dismiss without committing, then choose one and verify the submitted value. |
| How completion is communicated | Keep feedback by the action. Guard the submission while pending and only show success after confirmation. Mount a `role="status"` region before the action and update its text for a meaningful async result when focus stays in place. Keep failure guidance visible until it is resolved or no longer relevant. | A spinner as the only feedback, a new live region for each render, or announcing the same failure from both a focused error summary and a live region. | Submit twice under delay, verify one effect, then force a failure and retry. Check the button, status, focus, values and persisted outcome. Use the [state and recovery checks](../concepts/InterfaceStates.md) for unknown or partial outcomes. |

For example, after a custom or server validation failure, render the hint and the current error together. On correction, remove `postal-error` from `aria-describedby`, clear `aria-invalid` and remove or hide the error. Keep the label and hint.

```html
<label for="postal">Postal code</label>
<p id="postal-hint">Use the postal code for your delivery address.</p>
<input id="postal" name="postalCode" type="text" autocomplete="shipping postal-code"
       value="M5V" aria-invalid="true" aria-describedby="postal-hint postal-error">
<p id="postal-error">Enter the full Canadian postal code, for example M5V 2T6.</p>
```

Prefer the form's native submit path to adding a key handler for Enter. If a custom shortcut is essential, ignore Enter used to confirm an input method editor (IME) composition and route intentional sends through the same validated submit path as the button. Test composition, plain Enter and newlines where supported; an Enter key aimed at a candidate must not send half a message.
