# Verify delivery

For a small known edit, run its focused check directly. For a substantial or delegated change, identify the requested outcomes, the independent expectation for each and any mandatory gates. One observation can cover several claims. Check the highest-risk assumption before expensive dependent work.

## Match evidence to the claim

| Claim | Evidence that covers it | Common false pass |
| --- | --- | --- |
| The defect is fixed | [Replay the affected workflow](../../test/references/BehaviorTests.md#replay-a-workflow-regression) with the original input; check the final result and relevant side effects. | A helper or a mock passes while the caller still takes the broken path. |
| The candidate is ready | Build or assemble the intended files; inspect the actual diff and artifact; run the required checks for that input. | A lint pass is reported as a successful build, a command's exit status is lost in log filtering, or generated files differ from their sources. |
| A deployed or installed result works | Confirm the intended environment uses the candidate and run a representative, authorized consumer check there. | Local or CI results, a release tag, or a successful upload are treated as proof of the active instance. |
| Assigned work is integrated | Inspect what landed, recheck changed premises, and test the interaction between separately verified parts. | The individual reports are green but the assembled pieces disagree on the interface. |

## Reuse evidence deliberately

Run independent checks together when safe. Sequence producers before consumers: finish generating an artifact before validating its contents. Keep timings isolated. Capture exit status before filtering logs. Verify that the expected case ran; an empty selection or stale artifact can survive a successful command.

1. Name the artifact or revision, environment, input state and expected result. Identify acceptance criteria not covered by the most convenient check. Use [test](../../test/SKILL.md) to choose additional coverage and [Design evidence](../../design/references/flows/CollectEvidence.md) for visual or interaction claims.
2. Reuse a result when the relevant source, configuration, dependencies, fixture and environment still match. If one changed, replay the affected check, inspect its actual outcome and confirm that it exercised the expected case. Report skipped checks and failed first attempts where they affect the verdict.
3. Keep implementation, local verification and target acceptance distinct. If a check cannot run, state the missing capability and the specific result still unknown. Use [preflight](../../preflight/SKILL.md) for a capability blocker, [Review Loop](ReviewLoop.md) for outstanding findings, and [deploy](../../deploy/SKILL.md) for authorized target verification.

**Worked example.** A plugin builds and all source Markdown links pass, but users need an installable catalog. Inspect the packed artifact for the changed guide and its linked files. If host access is authorized, load the candidate in an isolated host and verify that the skill points into that package. Report "package contains the linked guide; the host discovered it" if those checks ran. Discovery alone does not establish that the agent selected the skill or followed its instructions on a real request.
