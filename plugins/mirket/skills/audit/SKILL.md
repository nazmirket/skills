---
name: audit
description: "Review diffs, pull requests, plans or systems for defects, requirement gaps, security and privacy risks. Recheck prior findings."
---

# Audit

Pin the revision or draft, scope and criteria. Trace affected callers, boundaries and invariants. Apply [engineering practices](../code/references/EngineeringPractices.md) to changed code. For rendered interfaces distinguish [visual critique](../design/references/flows/Critique.md) from [interaction checks](../design/references/flows/CollectEvidence.md#check-an-interaction).

Reuse evidence for the target and workload. Run focused, non-destructive checks for gaps, using [scanner guidance](references/README.md) where applicable. For [coverage and follow-ups](references/ReviewCoverage.md), identify the prior conclusion, changed premise and current verdict.

Lead with findings by impact and likelihood. Give location, trigger, evidence, consequence and next action. Separate defects from uncertain risks and improvements with a concrete benefit. State material gaps or the absence of findings. For review alone, stop here. When corrections are requested, fix and [recheck affected criteria](../execute/references/ReviewLoop.md).

## Security and privacy review

Identify protected assets and affected people. [Trace sensitive paths and verify safeguards](references/SecurityReview.md). Keep only necessary sanitized evidence in authorized locations. Exclude secrets from reports and fixtures. Leave access, retention and sharing policy to the human. Carry incident findings and preservation needs into [operations](../deploy/SKILL.md#operate-and-recover).

## Independent review

For serious consequences, name the assumption most worth a second opinion. For destructive data changes, explain how to check affected records and recovery on an isolated copy. If independence is required, the reviewer must be someone other than the author. If unavailable, give inline findings and leave that requirement open.
