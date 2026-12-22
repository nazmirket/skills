---
name: preflight
description: "Diagnose missing capabilities in the target runtime."
---

# preflight

[Probe the governing environment](references/EnvironmentReadiness.md) with a representative operation. Check which configuration, runtime and dependencies it actually uses. Distinguish missing, incompatible and unknown capabilities without exposing secrets.

## Use equivalent evidence

A local browser on the same build can verify [keyboard behavior](../design/references/flows/CollectEvidence.md#check-an-interaction) while CI execution remains unverified. Keep unmet criteria open.

## Verify setup

Confirm authority for the affected environment. After setup, exercise the capability there and resume the original check.
