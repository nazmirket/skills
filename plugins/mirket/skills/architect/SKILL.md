---
name: architect
description: "Compare system boundaries, model threats or write an ADR."
---

# architect

Trace one operation across owners. Compare [alternatives](references/BoundaryDecisions.md) on the constraint that separates them. Test the assumption most likely to reverse the choice. Explain what the chosen design costs and which commitments need approval.

In [diagrams](../design/references/formats/DiagramDesign.md), label consequential reads, writes and transfers with their source. Distinguish observed, proposed and unknown paths.

## Model threats during design

Identify actors crossing trust boundaries, protected assets and affected people. Compare [exposure and safeguards](references/BoundaryDecisions.md#compare-exposure). Leave policy choices to the human. For existing systems see [security review](../audit/SKILL.md#security-and-privacy-review).

## Record the decision

Write an ADR when requested or required. Use the existing collection or [numbering rules](../execute/references/Workspace.md#numbered-records) in `.work/decisions/`. Record [rationale and consequences](references/BoundaryDecisions.md#write-the-record), distinguish proposals from decisions and link superseded records.
