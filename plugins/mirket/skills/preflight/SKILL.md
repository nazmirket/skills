---
name: preflight
description: "Check runtime readiness and missing capabilities."
---

# preflight

Use the smallest [target environment probe](references/EnvironmentReadiness.md) that exercises the required capability. A successful operation can settle readiness. On failure check effective configuration, runtime and dependencies without exposing secrets. If access is unavailable, state what the records establish and which probe remains open.

## Use equivalent evidence

An alternative must preserve the conditions the claim depends on. A local browser may verify [keyboard behavior](../design/references/flows/CollectEvidence.md#check-an-interaction) on the same build while CI remains unverified. Hand off the environment, input and expected observation.

## Verify setup

Confirm authority for the affected environment. After setup, exercise the capability there and resume the original check.
