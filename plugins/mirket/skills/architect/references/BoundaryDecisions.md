# Boundary decisions

Use this guide when a choice changes what callers rely on, who owns a rule or state, or where trust, failures or deployments are isolated. Apply [Engineering Practices](../../code/references/EngineeringPractices.md) within each option. Use [refactor](../../refactor/SKILL.md) when the contract stays settled and the work is internal structure.

## Compare candidate contracts

If the options share an expensive assumption, challenge it before choosing between them. For example, before comparing two queue systems for a slow report, check whether the consumer needs a generated file at all. A paged query might serve an interactive preview, but cannot replace a promised point-in-time export. Keep the promise fixed while varying the mechanism.

1. State the outcome, fixed constraints and what remains open. Find the governing decisions and trace a normal operation from its entry point to its effects. Identify the caller, decision-maker for the rule, authoritative reader or writer, and external dependencies. Trace one adverse case that matters, such as a timeout after commit or a consumer on an older version. Mark observed behavior, supplied requirements and assumptions separately.
2. Sketch the current approach (or leading proposal) and the strongest viable alternative at the same level. For each, show one caller operation, what a caller must provide and may rely on, what the owner guarantees, when success is acknowledged and what happens on failure or retry. For a state boundary, show where permissions and consistency are enforced and who can change the state. For a dependency boundary, name the concrete dependency and who translates its behavior into the caller's contract.
3. Filter on hard requirements first. Compare how much policy callers still implement, what changes together, which failures can spread, and how the team would operate, change or recover each option. Prefer the smaller boundary when it satisfies the same constraints. A wrapper that passes every decision back to its callers adds a layer without concentrating ownership. A runtime split can provide independent recovery or deployment, but also introduces partial failure and needs an owner on both sides. A speculative adapter deserves no credit for a variant nobody needs.

## Compare exposure

For each sensitive operation, name the actor, affected people, protected data or capability, and destinations, including logs, queues and caches where relevant. Ask which component can read, write or transfer it under normal operation and when authorization or a dependency is unavailable. For each option, locate the safeguard, explain what it denies or limits, and identify any additional credentials, copies or trust assumptions it creates. Name what would establish the safeguard when implemented. Record residual exposure and policy questions for the human using [architect's design rules](../SKILL.md#model-threats-during-design).

## Test the deciding assumption

- Ask which unresolved fact would change the recommendation. Pick one discriminating case and write down the outcome that favors each option before gathering more evidence. If the fact cannot change the recommendation, stop the experiment there.
- Start with evidence from the project, installed stack or matching observations. Where it is insufficient, use the [authorized prototype method](../../execute/references/Prototype.md) for a bounded test, [migrate](../../migrate/SKILL.md) for state compatibility or [deploy](../../deploy/SKILL.md#operate-and-recover) for recovery evidence. A small logic fixture can settle an ordering rule; it cannot establish store isolation, peak capacity or recovery time in a different environment.
- Record the revision, environment, case, expected and actual outcome, and limit on what it proves. If a necessary premise stays open, give the conditional recommendation, the deciding check and any decision the human needs to make. Keep proposed choices distinct from settled decisions.

## Write the record

Follow [architect's placement and status rules](../SKILL.md#record-the-decision) and the existing collection's format. When no format exists, use these fields:

| Field | What a future reader needs |
| --- | --- |
| Status and decision-maker | What is proposed or settled, who made that decision, and when if relevant. |
| Context and constraints | The concrete boundary, representative caller or failure, and requirements that rule options in or out. |
| Decision and alternatives | The ownership or contract chosen, the strongest competing option, and the deciding tradeoff. |
| Consequences and evidence | What becomes easier, what cost or risk remains, how the deciding claim was checked, and what is still unverified. |
| Revisit when | A premise, threshold or requirement that would reopen the choice, plus the smallest useful check. |

For evidence used to settle the choice, record the setup, steps and observations in enough detail to reproduce the check. Attribute supplied results and mark assumptions still unverified. Keep the original rationale when evidence changes. Link the successor in the accepted record and its index where the collection calls for it. Verify the decision, status and links against the collection and any active plan.

## Worked example

A checkout change must reserve the last unit at most once despite concurrent checkouts or a retry after a lost response. The current inventory module can own the reservation and its request identity in one database transaction. A separate inventory service could also own stock, but checkout would need a pending state and a way to resolve an uncertain reservation response. Both options leave the stock rule with one owner. A shared table that both applications update would give neither owner a complete view of the rule.

The deciding question is whether the current database can enforce the reservation rule within the required latency under expected contention. An authorized isolated check would use the installed store and representative stock data: have two checkouts contend for one unit, repeat an already accepted request after a simulated lost response, and verify one reservation, a clear unavailable result for the other checkout, and the original reservation returned on retry. Check latency separately at the agreed peak workload against the checkout budget. Passing the logic cases alone leaves capacity open.

Recommend keeping inventory ownership in the existing application if those gates pass. The ADR would name inventory as the only writer, record the evidence and the remaining coupling to the checkout release, and revisit if peak contention exceeds the tested budget or independent inventory deployment becomes a requirement.
