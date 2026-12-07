# Refactor in reversible steps

Use this guide when moving a shared rule, replacing an internal boundary or switching several callers. The unit of progress is a simpler structure with the supported behavior still intact.

## Establish the baseline at the callers

Trace how callers reach the changed code through routes, imports, configuration or scheduled jobs. Inspect the actual calls and fixtures. List the observable results at risk, including defaults, order, errors and effects. Reuse matching evidence or capture focused before-and-after cases. A characterization case records the current observable behavior; if that behavior conflicts with a settled contract, resolve the conflict before using it as an expectation.

## Move one responsibility at a time

1. Choose a rule whose callers must change together. Identify its new owner and leave each caller's distinct inputs, defaults and output mapping in place. If the common code still needs to know which caller it is serving, check whether you are combining separate policies.
2. Extract or redirect one piece while the current entry points continue to work. Move one caller onto the shared path and compare its focused result to the baseline. Keep changes small enough to undo the last edit without unwinding unrelated work. If two copies of a rule must coexist briefly, preserve their behavior until callers switch.
3. Move the other affected callers with their own checks. Remove redundant code only after checking that no supported caller still reaches it. Keep existing tests that protect distinct behavior. When replacing an implementation-coupled test, first show that the behavior it protects is covered through a supported boundary.

Keep an authorized behavior fix separate so its evidence can explain the change. Use [Architect](../../architect/SKILL.md) for a lasting boundary decision or [Migrate](../../migrate/SKILL.md) when switching requires persistent-state compatibility or recovery work.

## Example: share the export job list rule

An HTTP endpoint and a CLI both list queued export jobs, oldest first with ID ascending for ties. They apply the limit after filtering and ordering. The CLI defaults to ten jobs; the endpoint defaults to twenty. Moving both adapters onto a shared function with one default would break a caller even if the filter stays correct.

1. Through each entry point, specify a limit of two. Use a fixture with two tied queued jobs `exp_09` and `exp_04` inserted in that order, one later queued job, and an older canceled job. Record `exp_04`, `exp_09` in that order. Separately, omit the limit with at least twenty queued jobs to distinguish the defaults. Check both entry points again with no queued jobs.
2. Move the shared filter and ordering into one query that accepts the resolved limit. Switch the CLI first and rerun its baseline cases. The CLI continues to parse arguments and format output. Keep the endpoint on its working path until its switch.
3. Switch the endpoint and rerun both sets of cases. Check routes and other references before removing the old query. Compare the final diff with the observed callers to confirm that the only moved responsibility is job selection, ordering and limiting.

Report which paths matched the baseline, any pre-existing failure and any caller you could not verify. A check of the new query alone cannot establish that both adapters still apply their original defaults and output contracts.
