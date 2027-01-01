---
name: audit
description: "Review plans and code for defects, security and privacy."
---

# audit

Pin the revision and criteria. For a plan, trace prerequisites and recovery. For a change, trace callers across affected [contracts](../code/references/EngineeringPractices.md). [Check the evidence](references/ReviewCoverage.md#establish-review-evidence) with focused, non-destructive probes. On [follow-up](references/ReviewCoverage.md#carry-coverage-forward), identify which premise changed and whether the finding still holds.

Try to disprove each finding against the actual caller or safeguard. Lead with confirmed findings by impact and likelihood. Show location, trigger, evidence and consequence. Separate open risks and coverage gaps. For review alone, stop. [Recheck authorized fixes](../execute/references/ReviewLoop.md) against the original failure.

## Security and privacy review

[Trace sensitive data and safeguards](references/SecurityReview.md). Use [scanners](references/README.md) where applicable. Sanitize evidence and preserve incident material for [recovery](../deploy/SKILL.md#operate-and-recover). Leave access, retention and sharing policy to the human.

## Independent review

Identify the assumption most worth challenging. For destructive changes, verify recovery on an isolated copy. Only a separate reviewer can satisfy an independence requirement; flag it if unavailable.
