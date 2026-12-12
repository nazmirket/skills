---
name: audit
description: "Review a diff, pull request, draft plan or scoped system for material defects, requirement gaps, security or privacy findings, or recheck a prior finding."
---

# Audit

Review a fixed target. For a judgment about a rendered interface, use [Design critique](../design/references/flows/Critique.md). For a specific UI behavior such as Escape dismissal or focus return, use [Design's interaction check](../design/references/flows/CollectEvidence.md#check-an-interaction).

1. Pin the revision, snapshot or draft, scope and criteria. Trace affected callers, boundaries and data invariants. For code review, apply [Engineering Practices](../code/references/EngineeringPractices.md) to the changed paths.
2. Reuse [Test](../test/SKILL.md) evidence for the target and workload. Run focused, non-destructive checks for material gaps. Open the matching [review or scanner guide](references/README.md) when its procedure applies.
3. Prioritize findings by impact and likelihood. Give each a location, trigger, evidence, consequence and next action. Distinguish confirmed defects, unverified risks and improvements tied to a concrete cost. State coverage gaps or the absence of material findings.
4. Stop at findings for review-only work. If the task includes corrections, make the authorized fixes and [recheck affected criteria](../execute/references/ReviewLoop.md).

For requirement and implementation checks or follow-up reviews, use [review evidence and coverage](references/ReviewCoverage.md). For a focused recheck, give the prior conclusion, changed premise and current verdict in the finding.

## Security and privacy review

Identify protected assets and affected people. Use [defensive security and privacy review](references/SecurityReview.md) to trace sensitive paths, verify effective safeguards and bound findings by exposure and evidence.

Retain only sanitized evidence needed for the review in authorized locations. Exclude secrets from reports and fixtures. Leave access, retention and sharing policy decisions to the human. Carry incident findings and evidence-preservation needs into the [operations guidance](../deploy/SKILL.md#operate-and-recover). The implementer handles authorized hardening.

## Independent review

For serious or hard-to-reverse consequences, identify the assumption most worth a second opinion. For destructive data changes, explain how to check both the affected records and recovery on an isolated copy. When independence is required by the request or project, the reviewer must not have authored the work. If unavailable, still give the inline findings and leave that requirement open. A fresh read by the author is not independent.
