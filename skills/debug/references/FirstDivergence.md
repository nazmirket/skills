# Trace the first divergence

Use this method when the visible failure has several plausible causes or crosses modules, processes or a store. Start with the evidence already available. If a focused check and the code explain the symptom, continue to the repair without adding probes.

## Get a comparison that can answer the question

- Use a failing command, request, test or sanitized trace with a verdict tied to the reported symptom. Record the revision, input and settings that matter. A failing setup step, a different error or a healthy retry does not establish the reported failure.
- Find a comparable working case and keep the relevant conditions matched. When no working case is available, mark which boundary values are expected and which are observed. Reduce one input, step or dependency at a time while the same failure persists. For intermittent failures, preserve the trigger while isolating competing work; use a controlled event order in a test environment when possible. Report the conditions and observed frequency if reproduction is still variable.
- Start from the wrong output or effect and follow the value or event back through the calls that produced it. Compare the last correct value with the first one that violates its boundary's contract. For async work, match events for the same operation and attempt before comparing order. The loudest error can be downstream of the cause.

## Pick a probe with different predicted results

For each plausible cause, state what one observable value or event would show if the cause were true. Pick the smallest observation that distinguishes the leading explanations. Inspect it with an existing trace, a breakpoint or a temporary probe at that boundary. When testing a change in isolation, vary one factor and confirm the changed case reached the code under test. Capture only the fields needed and remove temporary instrumentation after use.

**Example:** A CSV import reports success, but an exact lookup of opaque ID `0017` returns no record. Compare one-row fixtures with IDs `A017` and `0017` using the same build and settings. The contract preserves every character.

| Possible cause | Predicted observation |
| --- | --- |
| The parser coerces a numeric-looking ID. | The writer receives the number `17`. |
| Storage coerces the ID. | The writer receives `0017` as text, but the committed value is `17`. |

Inspect the parsed record at the writer's input. If it already contains the number `17`, fix the conversion in the import path. Padding IDs at lookup would guess their original length and could conflate two legitimate IDs.

## Close the evidence loop

After an authorized repair, rerun the original scenario as well as the reduced one. In the example, import and retrieve `0017` and `17` as distinct IDs through the normal entry points. Where a durable regression case is warranted, use [Test](../../test/SKILL.md#choose-the-check) to show that it catches the original failure and passes on the fix. If a faithful repro or discriminating probe remains unavailable, report the last confirmed event, what remains plausible and the evidence that would distinguish it.
