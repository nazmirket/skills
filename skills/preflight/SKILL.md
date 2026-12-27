---
name: preflight
description: "Check environment readiness, diagnose missing capabilities or verify setup."
---

# preflight

[Probe the target environment](references/EnvironmentReadiness.md) with a representative operation. Check effective configuration, runtime and dependencies without exposing secrets. If access is unavailable, state what the records establish and which probe remains open.

## Use equivalent evidence

An alternative must preserve the conditions the claim depends on. A local browser may verify [keyboard behavior](../design/references/flows/CollectEvidence.md#check-an-interaction) on the same build while CI remains unverified. Hand off the environment, input and expected observation.

## Verify setup

Confirm authority for the affected environment. After setup, exercise the capability there and resume the original check.
