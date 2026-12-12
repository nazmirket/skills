# Find guidance for the work

Start from the requested result. Use the matching row when needed; follow links for the decision at hand. Reuse applicable evidence. Routine work can proceed directly.

## Understand and decide

| Requested result | Guidance and expected result |
| --- | --- |
| Understand a project or its recorded decisions | [Adapt](../../adapt/SKILL.md) for facts from read-only inspection and [tracing a live contract](../../adapt/references/TraceProjectBehavior.md). |
| Check an external claim or research papers, documentation, communities, trends or history | [Search](../../search/SKILL.md) for sourced findings, disagreements and limits. |
| Choose, keep, adjust or replace a tool or format | [Equip](../../equip/SKILL.md) for a recommendation or bounded pilot. |
| Choose a model, reasoning effort or tool set for a task | [Execute](../SKILL.md) to [select a capable route](TaskRouting.md) from existing evidence; [Test](../../test/SKILL.md) for a [representative comparison](TaskRouting.md#benchmark-a-route) when requested. |
| Check tool or environment readiness | [Preflight](../../preflight/SKILL.md) for [target-specific readiness](../../preflight/references/EnvironmentReadiness.md) and authorized setup. Exercise the actual behavior separately when readiness alone cannot establish it. |
| Set product direction, priorities, requirements, success measures or launch readiness | [Ship](../../ship/SKILL.md) to develop a recommendation. The human makes the product decision. |
| Choose a lasting system boundary or compare design threats | [Architect](../../architect/SKILL.md) to compare designs, [model threats](../../architect/SKILL.md#model-threats-during-design) and [record a decision](../../architect/SKILL.md#record-the-decision) when requested or required. |
| Sequence substantial work, coordinate workers or check progress | [Plan](../../plan/SKILL.md) for [testable slices](../../plan/references/TestableSlices.md) and authority. Use [root-led coordination](../../plan/SKILL.md#coordinate-workers) to delegate separable execution and [tracking](../../plan/SKILL.md#track-authorized-work) for status. |

## Produce or change the work

| Requested result | Guidance and expected result |
| --- | --- |
| Integrate several changes or verify a specific deliverable | [Execute](../SKILL.md) for [delivery verification](VerifyDelivery.md) and [resolving review findings](ReviewLoop.md). Routine answers and known edits need no routing pass. |
| Implement a feature or get engineering, stack or CLI contract advice | [Code](../../code/SKILL.md) for implementation decisions and [engineering practices](../../code/references/EngineeringPractices.md) for software changes and reviews. |
| Write or review a document, report or in-product instructions, or turn a bug report into a ticket | [Author](../../author/SKILL.md) for writing, editorial findings or an [issue draft](../../author/references/IssueTriage.md) with reproduction status and priority. |
| Position an offer, write marketing copy, plan a campaign or measure conversion | [Market](../../market/SKILL.md) for messaging, distribution and measurement. Use Ship for offer changes and Design for visual identity. |
| Create, implement, polish or review a visual artifact or interface | [Design](../../design/SKILL.md) for visual work: [interface concepts](../../design/references/flows/Create.md#generate-an-interface-concept), [polishing existing UI](../../design/references/flows/Polish.md) or [critique](../../design/references/flows/Critique.md). Load it and the applicable guide before changing layout, styling, interaction, motion or accessibility. Use the [interaction check](../../design/references/flows/CollectEvidence.md#check-an-interaction) for a specific input and outcome. |
| Diagnose or fix an observed failure | [Debug](../../debug/SKILL.md) to establish the cause and evidence. A repair request continues through the smallest fix and its check. |
| Simplify existing code | [Refactor](../../refactor/SKILL.md) for structural changes and before-and-after checks. Report newly discovered defects and verify any authorized correction separately. |
| Change persistent state with compatibility or recovery requirements | [Migrate](../../migrate/SKILL.md) to define what to preserve, prove recovery and reconcile the transition. Routine reversible edits can proceed directly. |

## Verify, operate and hand off

| Requested result | Guidance and expected result |
| --- | --- |
| Verify behavior or performance, or fill a test evidence gap | [Test](../../test/SKILL.md) to choose checks and report observations. Run known checks directly and [compare measurements](MeasuredImprovement.md) when needed. |
| Review a change, plan or system for technical, security or privacy risks | [Audit](../../audit/SKILL.md) for findings and limits on a fixed target. Respect [independent review requirements](../../audit/SKILL.md#independent-review). The implementer handles [authorized hardening](#authorized-hardening). |
| Prepare or publish a versioned package, archive or release | [Execute](../SKILL.md) with [Versioned Distribution](VersionedDistribution.md) to identify and verify the exact artifact and publish it when authorized. |
| Design CI/CD, roll out or roll back a candidate, assess health or recover a service | [Deploy](../../deploy/SKILL.md) for pipelines, rollout verification and [operations](../../deploy/SKILL.md#operate-and-recover). Use [Debug](../../debug/SKILL.md) to investigate causes. |
| Hand off, pause or resume work | [Brief](../../brief/SKILL.md) to carry forward the next action, its authority and evidence. Use [pause or resume](../../brief/SKILL.md#pause-or-resume) on request. |
| Remove task leftovers or check what belongs in a commit | [Clean](../../clean/SKILL.md) to preserve unrelated work and verify the staged scope. |

## Work across skills

- For a literal heading fix with an existing test, inspect the heading, change it and run that test. A mention of a browser in project docs does not require browser tooling. If the heading is correct in the source but missing in the rendered report, inspect that output and trace the discrepancy.
- For a broken dialog, use Debug to find the cause and Design to guide the interaction change and verify Escape dismissal and focus return. The same agent can do both and deliver the checked repair.
- For a [prototype](Prototype.md), use Design for visual experiments and Architect for technical tradeoffs. The human decides product rules. Production work needs its own authority.
- For [versioned distribution](VersionedDistribution.md), prepare the candidate and publish when authorized. Use Migrate for state compatibility and reconciliation and Deploy to verify the served version. Production activation needs a decision on the exact candidate and target.

## Authorized hardening

The implementer makes the smallest correction that addresses the [finding](../../audit/SKILL.md#security-and-privacy-review). Reuse Test evidence that disallowed access is denied and legitimate behavior still works. Use Migrate when the fix requires a persistent-state transition, and Deploy when rollout is in scope. Production changes and shared credential rotation require applicable authority.
