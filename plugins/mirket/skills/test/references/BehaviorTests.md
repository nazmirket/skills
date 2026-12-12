# Test observable behavior

Use this guide to design a check when existing evidence leaves a gap. Name the regression the check would catch and get the expected result from a requirement, accepted example or hand-checked fixture. Drive the real code through a supported boundary and observe what a caller or downstream consumer relies on.

## Choose the boundary by what it can prove

| Claim | Useful check | What it leaves open |
| --- | --- | --- |
| A rule returns the correct answer for a given input. | Call the public operation with independently chosen input and expected output. | Wiring, serialization and effects beyond the operation. |
| An adapter preserves a contract such as ordering, rollback or wire format. | Use the real store or framework with representative input. Observe its supported read or response. | Whether the normal caller reaches that adapter with the right context. |
| The caller's job crosses several boundaries. | Drive the normal entry point with a representative fixture and observe the final result or effect. | Edge cases that a narrower check can exercise more directly. |

Prefer an assertion that survives a private reorganization. Assert call order or count when it is itself a promise, such as a receiver getting one notification for one request. A mock expecting a private helper call misses a wrong result and breaks when the helper is inlined. An expected value computed by the same helper as the result can pass even when both are wrong.

When a test-first approach helps clarify new behavior, take one caller-visible outcome through a failing check, the smallest implementation and a rerun. Add another check when it catches a different failure the existing evidence misses.

## Control the sources of variation

- Use a fixed clock or seed randomness at an existing test seam. When verifying an elapsed interval, advance a supported test clock. Isolate records, paths and other state per test and clean up resources that the test created, including after failure.
- Keep the behavior under test real. Substitute the external capability that would make the case slow, unsafe or unreliable, with responses that respect its contract. A fake store can exercise business policy; a real test store is needed to verify that store's isolation or rollback.
- For async work, prefer an explicit completion signal. If only observable state is available, wait for that condition with the harness's bounded wait and record the last observed state on timeout. A fixed sleep followed by a broad "did not crash" assertion provides neither reliable timing nor a verdict on completion.

## Replay a workflow regression

When a defect crossed boundaries, pair the focused regression with one end-to-end check of the broken journey. Reuse an existing check if it covers both. Keep permutations in the faster focused suite.

1. Reset an isolated fixture. Reproduce the triggering input and starting state through the user's actual command, interaction or consumer. Keep the suspect connection real. If access ends at a substitute, state exactly where verification stops.
2. Check the final output or persisted state independently, including an important effect that must **not** occur. For example, a successful import message can hide a dropped row. Read the saved rows through the normal reader and compare their values and count with the input contract.
3. Replay a relevant adverse path where it changes the verdict. For a retry-safe import, repeat the same request after a lost reply and verify one saved row, not two. Use the same store for the replay, a clean store for a new trial. Avoid replaying a live write with an uncertain outcome.
4. Keep a repeatable end-to-end case when the defect depends on wiring that narrower checks miss. Otherwise record the journey and observations alongside the focused regression. A passing helper and failing journey leave the workflow broken.

## Example: an export link expires on the boundary

An accepted example says that an export published at 10:00:00 UTC can be downloaded for ten minutes. In the existing harness, seed a completed export with known bytes. Run the normal download operation at 10:09:59 and expect those bytes; run it at 10:10:00 and expect `link_expired` with no bytes. Set both times through the service's clock, rather than asking the test to wait or letting the request choose the time.

The second case catches an implementation that treats the exact expiry instant as valid. A test of `isExpired` alone could pass even if the download path skipped it. If the claim is that a background job actually makes the file downloadable, drive the real job and wait for download readiness, then read the file. The fixed-clock rule check does not exercise publication.

For a new regression case, [compare it with the original and the fix](../SKILL.md#choose-the-check). If a case fails, confirm that it reached the intended path and failed on the promised outcome instead of on fixture setup. Report which claim each check covers and any relevant gap that remains.
