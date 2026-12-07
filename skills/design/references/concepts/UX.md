# User experience

Use when an interaction or product task needs clearer choices, feedback, or recovery. Start from the person’s goal and the system's actual behavior. For steps spanning time, roles or channels, use [Journey](Journey.md).

## Design actions as state changes

Walk one primary journey from entry to completion and one consequential failure or interruption. For each important step, record what the person knows, what they can do, when the action takes effect, how they can undo or recover, and where focus and scroll position belong. Preserve data and task context across back navigation or retries where appropriate. Do not invent behavior or change a product rule through interface copy.

Use [Interface States](InterfaceStates.md) when the action can load, wait, return nothing, fail, or become unavailable. Design around the transitions the product supports, including what the person can do while waiting and how they resume after failure.

- Use links for destinations and buttons for operations. Give controls names that match the outcome. Keep current location and a useful back path clear. Surface important actions without requiring hover or an undocumented gesture.
- Give fields persistent labels, constraints before commitment, and actionable errors by the affected inputs. Preserve valid entries and move focus predictably after failure. Where relevant, support native input types, paste, autofill, long values and international formats.
- Show consequences before irreversible or high impact actions. Prefer a safe undo when it fits the operation. Prevent accidental duplicate submissions while allowing meaningful retry or cancel.

## Write for the action and its state

Use the language of the task. Avoid naming a button `Continue` when `Review order` or `Save changes` tells the person what happens next. Put restrictions, prices, dates and deadlines beside the choice they qualify. State the actual consequence in a confirmation and use a specific action label, such as `Remove Alex from this team`. For errors, say what failed and what the person can do now; use a different explanation for no results, lack of access and a retryable failure. Check long or translated copy at the actual width. Keep essential information available if it wraps or if the UI uses a shorter label.

Use [Content and interface copy](Content.md) to choose which facts to put on the surface and keep the wording consistent across the whole path.

## Review the whole task

For a long form, submit two invalid fields alongside a valid entry. A summary can take focus and link to each affected input, with matching field-level messages. Follow each link with the keyboard, correct one field, submit again and check that the remaining error is findable and the valid value survives. Adapt the pattern to the form's length and validation timing.

Report the observed path and recovery. Describe the input method and any user evidence supporting a broader conclusion.
