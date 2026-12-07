# Trace project behavior

Use for an unfamiliar system, stale handoff, or contract that spans modules. Start with one question and one representative operation. A directory inventory is useful only if it helps locate the actual path.

## Identify the governing path

1. **Identify the checkout and entry point.** Record the relevant revision or current worktree changes. Start from the user's route, command, event, or job. Use the affected package's manifest, routing or job registration, and project instructions to find the runtime and implementation in use. In a monorepo, a similarly named module or test in another package is not evidence for the target.
2. **Follow one input across the boundary.** Trace where it enters, where it is validated, where policy is applied, which component can change state, and what the caller ultimately sees. For background work, follow the trigger through job dispatch, execution, retry and completion. Mark unobserved edges explicitly. Read one representative caller or test on each side of a disputed boundary rather than counting references to a symbol.
3. **Resolve the language.** Read the existing glossary, domain docs or contract where available. Keep meanings scoped to the owning context: an invoice can be *posted* in accounting while its notification is still *queued* in messaging. Use a boundary case to expose ambiguity. Record which meaning was documented, which path you observed, and any decision the human still needs to make. Keep architecture rationale in [existing decision records](../../architect/SKILL.md#record-the-decision).
4. **Return evidence the next step can reuse.** Give the entry point, a few consequential hops with file locations, the expected and observed behavior, and the remaining uncertainty. In read-only work, use source inspection or a permitted non-mutating check. If a probe would execute untrusted code or change shared data, leave its outcome open and identify a safe fixture or environment.

## Compare the evidence

| Weak inference | Better check |
| --- | --- |
| A README says CSV export is immediate, so the endpoint must generate it in its request. | Trace the registered route and its response, then the job consumer and ready-file path. Note when intent and implementation disagree. |
| A prior handoff says the job uses a database lease, so treat duplicate delivery as covered. | Check the live code or exact artifact for the lease, the write boundary, and what happens after a worker loses the lease. A superseded ADR may explain the old claim. |
| A passing helper test establishes the service contract. | Verify that the normal entry point actually calls the helper under the conditions in question. Report what the test covers and any unexercised branch. |

**Worked example.** A support note says a report is *ready* as soon as its request returns. The route returns `202` with a job ID; the worker writes the file and only then marks the job ready. The consumer polls that job before enabling download. Report the two boundaries as *accepted* and *ready*, cite the route and worker, and use one queued job with no file to distinguish them. If a requirement uses *ready* to mean queued, bring the conflict to the owner rather than editing behavior or promoting the support note to a rule.
