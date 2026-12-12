---
name: plan
description: "Plan substantial or risky work, coordinate workers, or check progress on authorized work."
---

# Plan

Use a plan on request or when dependencies, risk or coordination warrant one. Keep routine authorized work direct. Go straight to [coordination](#coordinate-workers) for assignments or [tracking](#track-authorized-work) for status.

## Build the plan

- For multi-step work with uncertain requirements, shared contracts or independent deliverables, use [Plan testable slices](references/TestableSlices.md) before assigning implementation.
- Establish the outcome, baseline, authority and acceptance criteria. Reuse settled decisions and evidence. Use [Adapt](../adapt/SKILL.md) for missing facts that affect the plan and [Architect](../architect/SKILL.md) for consequential system choices. Surface assumptions and bring material product or scope decisions to the human.
- Sequence work by dependency and pair each step with a check. Specify owners, interfaces and integration checks for shared work. Where in scope, use [Migrate](../migrate/SKILL.md) for persistent-state compatibility and recovery and [Deploy](../deploy/SKILL.md#establish-readiness) for rollout and stop conditions. Use [Audit](../audit/SKILL.md#independent-review) when independent review is required or a distinct review would change readiness.

## Save only what needs to last

Keep a plan in chat unless a persistent record is requested or needed for coordination. Use the project's existing tracker or location first. If a local file is appropriate and no convention exists, use [the workspace defaults](../execute/references/Workspace.md#numbered-records). A plan is not permission to publish it.

Record the outcome, source of authority and material decisions, pending criteria, evidence links, steps and current status. Capture revision, environment, commands and results for baselines that are hard to reconstruct. Track implementation and verification separately. Split evidence, scope, outcome or progress into dedicated files only when scale or project convention calls for it. Resume existing plans in their current layout, preserve the agreement and update status from verified evidence.

## Hand off or execute

For a plan-only request, use read-only checks and stop at the plan. Implement, build candidates or rehearse under existing execution authority. Mark a written plan approved only on its explicit approval. Adjust routine details within the agreed boundaries. Keep blocked decisions and review gates open while independent authorized work proceeds. Close when work and required checks are complete or the human explicitly accepts remaining gaps.

## Coordinate workers

- Respect user and host rules on delegation, depth, permissions and cost. Work directly when that is simpler. Split independent work when requested or when the gain in time or evidence justifies coordination. If required independence is unavailable, say which check remains open.
- Match workers, models and effort to [verified results on similar tasks](../execute/references/TaskRouting.md). Give each worker the goal, scope, permitted actions, deliverable and check. Use [Brief](../brief/SKILL.md) for complex handoffs. Isolate concurrent writers or sequence overlapping edits.
- Keep one owner for integration. Workers stay within scope and report evidence, blockers and changed assumptions. Relay changes to affected workers and revisit dependent results. The owner checks the combined outcome, even when individual assignments passed.

## Track authorized work

Read the matching record. Report completed, next and blocked work with evidence, distinguishing reported, verified and unknown status. Recheck stale evidence only where it affects readiness, or name the gap. Stop after a status-only snapshot. During authorized execution, give the update and continue unless asked to pause. Save a standalone status update only on request in the existing status location.
