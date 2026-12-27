# Lifecycle and conversion

Improve a specific transition from genuine intent to realized value. Define the cohort, step, conversion event, observation window and next useful action. A higher click rate is weak evidence if the people who click cannot complete the next step.

1. Trace the current journey from the entry message to the intended action and feedback. Compare device, source, customer state, and segment where they could explain a drop. Check the event first; a missing or duplicated event can look like a behavior problem.
2. Sort friction by cause: mismatched expectation, unclear next step, excessive effort, missing trust, inaccessible interaction, or failure. Use actual behavior and support evidence to choose what to fix. If a form fails or shows a price that differs from the approved terms, report the affected step and evidence. Route an authorized repair to the implementer and recheck the conversion path afterward.
3. Choose the smallest change that addresses the likely cause. For onboarding, define first experienced value and remove steps that do not help reach it. For retention, distinguish voluntary churn, payment problems, and inactivity. For messaging, define who qualifies, when it fires, how often, and when it stops.
4. Check primary conversion and a downstream guardrail such as activation, refunds, cancellation, complaints or support burden. Preserve meaningful consent, readable terms and an easy way to decline or leave. Use [ship](../../ship/SKILL.md) to assess product rules or entitlements and [design](../../design/SKILL.md) for interface changes.

For a triggered sequence, write the entry event and required permission, wait window, message purpose, destination, frequency cap and exit rule. Check eligibility again immediately before sending. Reuse a recent successful action to suppress an obsolete reminder, including when the same person completed the task on another device. Deduplicate sends by recipient, sequence enrollment and step across duplicate events, retries and concurrent workers. Reconcile an uncertain delivery before resending. Keep service messages and promotional messages distinct.

For example, a team has imported its first schedule but has yet to share a shift. Draft a reminder that opens the imported schedule with a clear sharing action. In a test fixture, verify that a duplicate trigger sends one reminder to a still-eligible recipient and that sharing during the wait or opting out suppresses it. Judge the campaign by completed sharing and subsequent team use, with complaints or opt-outs as guardrails.

Return the diagnosis, priority change, proof or test design, and conditions for reverting or continuing. Use [Measurement](Measurement.md) only when instrumentation or interpretation needs separate work.
