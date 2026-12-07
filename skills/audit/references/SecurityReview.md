# Defensive security and privacy review

Review a fixed target using [Audit's security and privacy rules](../SKILL.md#security-and-privacy-review). Start with an approved policy or control objective and the people, data or capabilities it protects. Choose the paths affected by the change or review question, including alternate entry points such as background work or exports when they handle the same assets.

## Trace the effective control

For each path, follow the request or data from its source to the protected operation and any copies. Record the identity and scope that the server or worker actually uses, where the guard runs, and what happens if state or a dependency is absent. Inspect the configuration and service identity that apply to the reviewed environment; a middleware annotation or policy file alone does not establish that it covers the running path.

| Surface | Evidence to look for |
| --- | --- |
| Access to an object or operation | Where identity comes from; whether the enforcement point checks the action and object or tenant scope before access; whether list, detail, bulk and worker paths apply the same policy where required. Check both required denials and a permitted control case with approved synthetic fixtures. |
| External input and resource use | The parser or validator at entry, supported sizes and work limits, safe APIs at interpreter boundaries, and expected handling of invalid or absent input. Check ordinary boundary values under the actual contract. |
| Sensitive data in outputs or copies | Which fields cross into responses, logs, metrics, queues, exports or vendors; the effective filtering point and destination; whether retention and deletion cover each copy under the agreed policy. A redacted response gives no evidence about the error log. |
| Secrets, dependencies and build inputs | The credential source and scope, and which artifact, dependency resolution or image the target actually runs. Inspect commands in untrusted configuration as data. A mutable reference is a reviewability concern; an exact version alone does not establish transitive integrity, provenance or appropriate access. |

Use the [scanner guides](README.md) only where their evidence helps. Confirm matches against the reviewed target and relevant path. Prefer source, built configuration and existing authorized evidence; use focused defensive checks in an authorized environment when those leave a material gap. A design review can establish what a proposal specifies or omits; runtime behavior remains unverified. Record the control observed, the affected path, the plausible consequence and any unknown deployment fact. A missing control in the reviewed code does not establish that anyone accessed data or that every environment is affected.

## Worked finding

A report-job change adds a structured error event. The approved logging rule permits a job ID and error category. The reviewed error branch hands the entire request to a serializer that forwards every field, including requester contact details. Report the policy mismatch in that branch and the risk that contacts reach the log sink whenever the job fails. Leave the effect of target overrides and sink access open if neither was inspected. Recommend selecting only the permitted fields before logging. A synthetic fixture can verify the failure remains observable in the configured sink without contact details. Follow [authorized hardening](../../execute/references/Routing.md#authorized-hardening) if the task includes the correction.
