---
name: preflight
description: "Check environment readiness, diagnose missing capabilities or verify setup in the target runtime."
---

# Preflight

Identify the target and required capability. If an approved equivalent already answers the question, use it. Otherwise check the configuration that actually governs execution, such as a container, lockfile or CI job.

When installation and behavior disagree or several runtimes could be active, [probe the actual environment](references/EnvironmentReadiness.md) with the smallest representative operation. Distinguish missing, incompatible and unknown capabilities without exposing secrets.

## Use equivalent evidence

A host browser exercising the same build can verify [keyboard behavior](../design/references/flows/CollectEvidence.md#check-an-interaction) while CI execution remains unverified. State where the check ran and what it proves. Keep unmet criteria open unless the human accepts a weaker substitute.

## Verify setup

Check the command and its effects before authorized setup. For recurring gaps, identify the shared fix and confirm authority for that environment. Verify basic function in the target, then resume the original check when in scope.
