---
name: architect
description: "System boundaries, threat models and ADRs."
---

# architect

Trace one operation across owners. If ownership and contracts are settled, use [code](../code/SKILL.md) for implementation or [record the decision](#record-the-decision) when requested. For an open choice, compare [alternatives](references/BoundaryDecisions.md) against the current approach on the deciding constraint. Test the assumption most likely to reverse the choice. Explain costs and commitments needing approval.

In [diagrams](../design/references/formats/DiagramDesign.md), label consequential reads, writes and transfers with their source. Distinguish observed, proposed and unknown paths.

## Model threats during design

Identify actors crossing trust boundaries, protected assets and affected people. Compare [exposure and safeguards](references/BoundaryDecisions.md#compare-exposure). Leave policy choices to the human. For existing systems see [security review](../audit/SKILL.md#security-and-privacy-review).

## Record the decision

Write an ADR when requested or required. Use the existing collection or [numbering rules](../execute/references/Workspace.md#numbered-records) in `.work/decisions/`. Record [rationale and consequences](references/BoundaryDecisions.md#write-the-record), distinguish proposals from decisions and link superseded records.
