---
name: architect
description: "Compare system designs, test feasibility, model threats and privacy tradeoffs, choose boundaries or write an ADR."
---

# Architect

Trace a representative operation, data ownership and relevant decisions. Compare [credible alternatives](references/BoundaryDecisions.md) against the requirement that separates them. Test the assumption most likely to reverse the choice. Keep accepted decisions in force unless evidence challenges their rationale.

Recommend a design and explain the tradeoff. Resolve consequential product, cost, security or operating choices with the human. When implementation is authorized, proceed on settled decisions.

For [system diagrams](../design/references/formats/DiagramDesign.md), identify who performs each read, write or transfer. Label consequential connections with the operation and source at the inspected revision. Distinguish observed, proposed and unknown paths.

## Model threats during design

Identify protected assets, affected people and actors crossing trust or data boundaries. [Compare exposure and safeguards](references/BoundaryDecisions.md#compare-exposure). Leave access, retention and sharing policy to the human. For an existing target use [security review](../audit/SKILL.md#security-and-privacy-review).

## Record the decision

Write an architecture decision record (ADR) when requested or required by project practice for a lasting change. Otherwise give the rationale in chat or the current plan.

- Follow the component's collection, index and numbering. For a first collection use `.work/decisions/` and [numbering rules](../execute/references/Workspace.md#numbered-records). Link from the active plan. Report the intended path if saving fails.
- Record [choice, rationale, evidence and consequences](references/BoundaryDecisions.md#write-the-record). Mark proposals as such until settled. Preserve superseded records and link successors. Include private material only when authorized.
