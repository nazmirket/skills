# Find guidance for the work

Choose by the requested result. Follow explicit requests and required gates first. Handle known edits, answers and checks directly. Start with the decision blocking progress. Consult one matching section; links are alternatives unless required. Reuse evidence across skills.

For example, “draft a ticket for this failed import” ends with a ticket. “Fix it” requires diagnosis and replay. If the user then requests the repair, reuse the ticket's reproduction after checking that the input and version still match. If a skill is denied, respect the restriction. Continue independent work and flag any unmet requirement.

## Understand and decide

| Requested result | Guidance and expected result |
| --- | --- |
| Understand this project or a past decision | [adapt](../../adapt/SKILL.md) for read-only [contract tracing](../../adapt/references/TraceProjectBehavior.md). |
| Verify an external claim, trend or source | [search](../../search/SKILL.md) for evidence and limits. |
| Choose a tool, dependency or format | [equip](../../equip/SKILL.md) for adoption tradeoffs or a pilot. |
| Choose among available models, effort levels or tools for this task | [execute](../SKILL.md) for [task evidence and benchmarks](TaskRouting.md). |
| Check whether the target runtime can do the work | [preflight](../../preflight/SKILL.md) for readiness and authorized setup. |
| Set product priorities, requirements, pricing or launch criteria | [ship](../../ship/SKILL.md) for a recommendation to the decision maker. |
| Compare system boundaries, threats or feasibility | [architect](../../architect/SKILL.md) for tradeoffs and [decision records](../../architect/SKILL.md#record-the-decision). |
| Sequence work, coordinate workers or report progress | [plan](../../plan/SKILL.md) for dependencies, [coordination](../../plan/SKILL.md#coordinate-workers) and status. |

## Produce or change the work

| Requested result | Guidance and expected result |
| --- | --- |
| Integrate changes or resolve findings | [execute](../SKILL.md) for [delivery checks](VerifyDelivery.md) and [rechecks](ReviewLoop.md). |
| Implement a feature, optimize code or explain stack behavior | [code](../../code/SKILL.md) for caller contracts and implementation. |
| Write, review or convert documentation, reports or bug tickets | [author](../../author/SKILL.md) for the reader's next action. |
| Define brand voice, position an offer, write sales copy or measure acquisition | [market](../../market/SKILL.md) for messaging, distribution and conversion. |
| Create, refine or critique a visual artifact or interface | [design](../../design/SKILL.md) and the applicable guide before visual implementation, layout, styling, interaction, motion or accessibility changes. |
| Explain or repair an observed failure | [debug](../../debug/SKILL.md) for cause and evidence; repair and replay when requested. |
| Simplify structure while preserving behavior | [refactor](../../refactor/SKILL.md) for equivalent caller outcomes. |
| Change persistent state with compatibility or recovery risks | [migrate](../../migrate/SKILL.md) for preservation, recovery and reconciliation. |

## Verify, operate and hand off

| Requested result | Guidance and expected result |
| --- | --- |
| Choose checks, fill coverage gaps or benchmark | [test](../../test/SKILL.md) for evidence and [comparable measurements](MeasuredImprovement.md). |
| Review a change, plan or system for defects or risks | [audit](../../audit/SKILL.md) for findings. Stop at review unless [correction is authorized](#authorized-hardening). |
| Prepare or publish a versioned release | [execute](../SKILL.md) for [artifact identity and distribution](VersionedDistribution.md). |
| Design CI/CD, deploy, roll back or assess service health | [deploy](../../deploy/SKILL.md) for rollout and [recovery](../../deploy/SKILL.md#operate-and-recover). |
| Hand off, pause or resume | [brief](../../brief/SKILL.md) for the next action, authority and evidence. |
| Remove leftovers or check commit readiness | [clean](../../clean/SKILL.md) to check affected consumers and isolate authorized changes. |

## Work across skills

Choose by the decision still open. Stop when the requested result is established.

| Situation | How the request changes the route |
| --- | --- |
| An unfamiliar import job | Trace its current rules with `adapt`. Check an external format claim with `search`. Explain a specific rejected file with `debug`. |
| Replacing a queue | Use `architect` to decide who owns retries, `equip` to compare libraries, or `preflight` to check the selected driver in the runner. |
| Changing an API | Implement a new contract with `code`. Simplify internals under a fixed contract with `refactor`. Use `audit` to find risks or `test` to prove a particular outcome. |
| Introducing a trial | Assess eligibility and product readiness with `ship`, explain the offer with `market`, or check setup instructions with `author`. |
| Releasing an update | Sequence dependencies with `plan`. Verify the assembled candidate with `execute`. Check what users actually receive with `deploy`. Transfer the verified state with `brief`. |

### Combine checks

- “Why is export slow?” [Trace the delay](../../debug/SKILL.md). “Time this export” calls for a [measurement](MeasuredImprovement.md). “Speed it up” needs the baseline, a change at the bottleneck and the same workload with equivalent output.
- For a broken dialog, diagnose the cause, then apply [design](../../design/SKILL.md) and the [interaction check](../../design/references/flows/CollectEvidence.md#check-an-interaction) before editing. One keyboard replay can verify both dismissal and focus return.
- For a [prototype](Prototype.md), test the open question. A visual comparison can settle layout without deciding production architecture or authorizing rollout.

## Authorized hardening

Correct the [finding](../../audit/SKILL.md#security-and-privacy-review) at its cause. Verify denied and legitimate paths. For persistent transitions check compatibility and recovery. Production changes and shared credential rotation require applicable authority.
