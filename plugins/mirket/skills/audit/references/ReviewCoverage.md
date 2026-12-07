# Coverage across reviews

## Establish review evidence

1. Pin the target and expected behavior. Read the relevant request, spec, ADR, examples or acceptance criteria before judging the diff. Find local rules that actually apply to the changed paths. When purpose or criteria are missing, continue supported checks and state which conclusions need stronger evidence.
2. Check both the requested outcome and the implementation. For the outcome, look for omitted or partial behavior and changes beyond the agreed scope. For the implementation, follow the normal entry point into the changed code and through the affected caller or dependency. Examine the relevant adverse path: a missing record, a retry after uncertain success, an older consumer, or the smallest case that puts the claimed invariant at risk. A plan review traces the proposed sequence and its prerequisites; it cannot establish implemented behavior.
3. Seek evidence that could rule out a suspected defect. Inspect the effective condition, configuration and fallback before reporting. A style preference, a scanner match, a large diff or a passing test in an unrelated path is not a finding on its own. Use [Test](../../test/SKILL.md) for the smallest meaningful check and distinguish code evidence, an observed result and an unresolved premise. Reuse earlier results only when their dependencies still match.
4. Report material findings in impact order. Give the requirement or invariant, a precise location in the target, the condition that reaches it, the evidence, the consequence and a next step. For example: "`exportPage` advances the cursor after a failed write; the export can omit that page on retry. The write-error branch still calls the same cursor update as success. Advance the cursor only once the page is durable; the interrupted-export check is still open." Keep the evidence for the defect separate from a reviewer's suggested fix. Under [the review loop](../../execute/references/ReviewLoop.md), verify the premise of a proposed fix before applying it and recheck the original criterion after any authorized correction.

## Carry coverage forward

Use a compact table when a review spans several boundaries or someone will revisit earlier conclusions. Identify the target revision and scope. Use the existing issue or report format when it already carries this information. A findings-only request can return the table in chat.

Give each row a stable description of the behavior under review. Cite the evidence and the condition under which it applies. Record what was checked even when the result was clear or a suspected defect was ruled out. For an open row, name the smallest check that could settle it. Count an area as examined only to the extent the evidence covers it.

### Worked example

A second review of a reporting service moves from revision A to B. The renderer at B now bundles a font. The CSV writer and its inputs are identical at both revisions.

| Area | Revision and evidence | Conclusion | Follow-up |
| --- | --- | --- | --- |
| CSV row count | At A, the two-page fixture produced all 51 rows. At B, the writer, pagination caller, and fixture match A. | The earlier missing-row report was ruled out for this path. | Reopen if the writer, caller, or pagination contract changes. |
| Report size | At A, the largest supported report fit the delivery limit with the old font. At B, the renderer embeds a different font. | The previous size conclusion is open at B. | Export the largest supported report at B and compare its byte size with the current delivery limit. |
| Scheduled delivery | Neither review had a run from the scheduler. The manual export exercises a different entry point. | Unexamined. | Inspect a scheduled run at B before assessing this path. |

On the next review, compare the evidence's dependencies as well as the named file. Changes to a caller, configuration, fixture, runtime, or data contract can invalidate a conclusion even when the reviewed lines are identical. Preserve the revision and reason for a superseded verdict so the next reviewer can follow the change. Keep sensitive evidence in its authorized location and reference only what the report needs.
