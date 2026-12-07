# Plan testable slices

Use when several changes must combine into a working result. A useful plan settles the decisions another implementer could not infer safely and states how to tell when each part works. Apply [Plan's rules](../SKILL.md) for storage, handoff and stopping.

1. **Resolve the decision that unlocks the rest.** Check the code, current requirements and working examples before asking. State a material choice in terms of user-visible consequences, propose a default with its tradeoff, and defer questions that depend on the answer. Keep independent work moving. A fact such as the upload limit in production belongs in [Adapt](../../adapt/SKILL.md) or [Preflight](../../preflight/SKILL.md); an unagreed promise about larger files belongs with the decision maker.
2. **Slice by a result someone can accept.** Trace the normal entry point and divide where a deliverable can be checked or rejected independently. Include required config, docs and fixtures with the behavior they enable. Write down the existing owner and actual paths, the input/output or data contract, dependencies and permitted writes. Parallelize only after the handshake between slices is stable.
3. **Pair each slice with an observable check.** Give a representative input, expected outcome and where to observe it. Put failure cases with the slice that owns them: denied access, retries, old consumers or incomplete state as relevant. Reuse existing checks; ask for new coverage when an important regression would otherwise slip through. Use the [delivery evidence guide](../../execute/references/VerifyDelivery.md) for the combined outcome.
4. **Review coverage and order.** Trace every accepted requirement to a slice, and verify that each consumed interface is supplied before use. Stage work so a failure can be stopped or recovered within the agreed limits. If an assumption changes, update affected slices and invalidate only evidence that depended on it. Prefer one shared record to copies that diverge.

## Worked example: retry a failed export

Assume the accepted rule is that an authorized user may retry a failed job, and an ambiguous response must not enqueue two retries. The request asks for implementation, not for production activation.

| Order | Slice and boundary | Acceptance |
| --- | --- | --- |
| 1 | Update the existing retry endpoint and job write path. Fix the response contract for a new job, a replay and a denied caller before starting the UI. | The same retry request repeated for a failed job refers to one queued job. An unrelated user cannot enqueue it. A regression check observes job count, not just HTTP status. |
| 2 | Wire the existing failed-job view to the settled responses. Preserve keyboard focus and the user's context when the request fails. | Retry from the actual view; observe pending, success and failure. On an ambiguous response, retry and confirm the same job ID. Use [Design](../../design/SKILL.md) for the interaction. |
| 3 | Verify the integrated path in the authorized environment. | The selected new job completes and downloads the expected export. Existing successful jobs still download. Report any target check left open. |

**Avoid:** Assigning separate writers to the UI and endpoint while both are inventing retry semantics, or listing "backend, frontend, tests" without an observation for each. Depending on scale, one implementer can do these slices in order. A plan for a read-only recommendation would stop before any of the edits.
