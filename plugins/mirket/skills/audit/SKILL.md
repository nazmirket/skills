---
name: audit
description: "Review changes or systems for defects, security and privacy risks."
---

# audit

Pin the revision and criteria. Trace callers across changed [contracts](../code/references/EngineeringPractices.md). Probe likely failures with focused, non-destructive checks. For [follow-ups](references/ReviewCoverage.md), identify which premise changed and whether the finding still holds.

Lead with actionable findings by impact and likelihood. Show location, trigger, evidence and consequence. State coverage gaps. For review alone, stop. [Recheck authorized fixes](../execute/references/ReviewLoop.md) against the original failure.

## Security and privacy review

[Trace sensitive data and safeguards](references/SecurityReview.md). Use [scanners](references/README.md) where applicable. Sanitize evidence and preserve incident material for [recovery](../deploy/SKILL.md#operate-and-recover). Leave access, retention and sharing policy to the human.

## Independent review

Identify the assumption most worth challenging. For destructive changes, verify recovery on an isolated copy. Only a separate reviewer can satisfy an independence requirement; flag it if unavailable.
