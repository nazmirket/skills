---
name: architect
description: "Compare technical designs and their threats or privacy tradeoffs, test feasibility, choose a lasting system boundary, or record an ADR."
---

# Architect

Record settled changes to lasting boundaries, such as interfaces, data ownership or host inputs, in an architecture decision record (ADR). Keep local choices in the diff or plan. [Refactor](../refactor/SKILL.md) handles structure within a settled contract.

## Compare the options

- Check relevant ADRs and trace representative behavior, owners and data paths. Use [boundary decisions](references/BoundaryDecisions.md) to compare credible contracts, identify a deciding assumption and test it where needed.
- Decide within the approved outcome. Bring unsettled requirements and consequential product, cost, security or operating tradeoffs to the human. Stop when evidence supports a recommendation or identifies the deciding question.
- Flag a potentially stale assumption and name the deciding check. Keep accepted decisions in force until evidence challenges their rationale. Preserve the record and link any successor.

For a system diagram, trace a representative operation to the actor that performs each read, write or transfer. Label consequential connections with the operation and source location at the inspected revision. Distinguish observed, proposed and unknown connections for [Design](../design/references/formats/DiagramDesign.md).

## Model threats during design

Identify protected assets, affected people and who crosses each trust or data boundary. [Compare exposure and safeguards](references/BoundaryDecisions.md#compare-exposure) across the options. The human decides access, retention and sharing policy. Use [Audit](../audit/SKILL.md#security-and-privacy-review) to assess an existing target separately.

## Record the decision

- Give open recommendations in chat. Save a proposed ADR when requested or required and an accepted ADR for a settled boundary change.
- Follow project instructions, index, format and numbering in the collection governing the affected component. Use `.work/decisions/` and the [numbering rules](../execute/references/Workspace.md#numbered-records) for a first collection. Link the ADR from the active plan if present. Report the intended path if a save fails.
- Capture the choice, rationale, consequences and evidence using the [decision record fields](references/BoundaryDecisions.md#write-the-record). Include private material only when authorized.
- Give [Plan](../plan/SKILL.md) the ADR when implementation needs sequencing. Implementation requires authority.
