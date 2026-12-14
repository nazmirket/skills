# Find guidance for the work

Route by the requested result. Handle known edits, answers and checks directly. When several rows fit, start with the one that resolves the uncertainty blocking progress. Add guidance for a distinct decision or requirement. Reuse evidence across skills.

## Understand and decide

| Requested result | Guidance and expected result |
| --- | --- |
| Understand this project or a past decision | [Adapt](../../adapt/SKILL.md) for read-only [contract tracing](../../adapt/references/TraceProjectBehavior.md). |
| Verify an external claim, trend or source | [Search](../../search/SKILL.md) for evidence and limits. |
| Choose a tool, dependency or format | [Equip](../../equip/SKILL.md) for adoption tradeoffs or a pilot. |
| Choose among available models, effort levels or tools for this task | [Execute](../SKILL.md) for [task evidence and benchmarks](TaskRouting.md). |
| Check whether the target runtime can do the work | [Preflight](../../preflight/SKILL.md) for readiness and authorized setup. |
| Set product priorities, requirements, pricing or launch criteria | [Ship](../../ship/SKILL.md) for a recommendation to the decision maker. |
| Compare system boundaries, threats or feasibility | [Architect](../../architect/SKILL.md) for tradeoffs and [decision records](../../architect/SKILL.md#record-the-decision). |
| Sequence work, coordinate workers or report progress | [Plan](../../plan/SKILL.md) for dependencies, [coordination](../../plan/SKILL.md#coordinate-workers) and status. |

## Produce or change the work

| Requested result | Guidance and expected result |
| --- | --- |
| Integrate changes or resolve findings | [Execute](../SKILL.md) for [delivery checks](VerifyDelivery.md) and [rechecks](ReviewLoop.md). |
| Implement a feature, optimize code or explain stack behavior | [Code](../../code/SKILL.md) for caller contracts and implementation. |
| Draft or review a document, product instructions or bug ticket | [Author](../../author/SKILL.md) for the reader's next action. |
| Position an offer, write sales copy or measure conversion | [Market](../../market/SKILL.md) for messaging, distribution and measurement. |
| Create, refine or critique a visual artifact or interface | [Design](../../design/SKILL.md) and the applicable guide before visual implementation, layout, styling, interaction, motion or accessibility changes. |
| Explain or repair an observed failure | [Debug](../../debug/SKILL.md) for cause and evidence; repair and replay when requested. |
| Simplify structure while preserving behavior | [Refactor](../../refactor/SKILL.md) for equivalent caller outcomes. |
| Change persistent state with compatibility or recovery risks | [Migrate](../../migrate/SKILL.md) for preservation, recovery and reconciliation. |

## Verify, operate and hand off

| Requested result | Guidance and expected result |
| --- | --- |
| Choose checks, fill coverage gaps or benchmark | [Test](../../test/SKILL.md) for evidence and [comparable measurements](MeasuredImprovement.md). |
| Review a change, plan or system for defects or risks | [Audit](../../audit/SKILL.md) for findings. Stop at review unless [correction is authorized](#authorized-hardening). |
| Prepare or publish a versioned release | [Execute](../SKILL.md) for [artifact identity and distribution](VersionedDistribution.md). |
| Design CI/CD, deploy, roll back or assess service health | [Deploy](../../deploy/SKILL.md) for rollout and [recovery](../../deploy/SKILL.md#operate-and-recover). |
| Hand off, pause or resume | [Brief](../../brief/SKILL.md) for the next action, authority and evidence. |
| Remove leftovers or check commit scope | [Clean](../../clean/SKILL.md) to isolate authorized changes. |

## Work across skills

- “Why is export slow?” Trace the delay. “Time this export” calls for a measurement. “Speed it up” needs the baseline, a change at the bottleneck and the same workload with equivalent output.
- For a broken dialog, diagnose the cause, then apply Design and the [interaction check](../../design/references/flows/CollectEvidence.md#check-an-interaction) before editing. One keyboard replay can verify both dismissal and focus return.
- For a [prototype](Prototype.md), test the open question. A visual comparison can settle layout without deciding production architecture or authorizing rollout.

## Authorized hardening

Correct the [finding](../../audit/SKILL.md#security-and-privacy-review) at its cause. Verify denied and legitimate paths. For persistent transitions check compatibility and recovery. Production changes and shared credential rotation require applicable authority.
