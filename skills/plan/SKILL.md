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

Keep a plan in chat when the session can carry it. For durable tracking or handoff, use `Plan.md` in a [numbered folder](../execute/references/Workspace.md#numbered-records) under `.work/plans/` per the [workspace rules](../execute/references/Workspace.md). Use a shared location only on request or project requirement.

Record the outcome, source of authority and material decisions, pending criteria, evidence links, steps and current status. Capture revision, environment, commands and results for baselines that are hard to reconstruct. Track implementation and verification separately. Split evidence, scope, outcome or progress into dedicated files only when scale or project convention calls for it. Resume existing plans in their current layout, preserve the agreement and update status from verified evidence.

## Hand off or execute

For a plan-only request, use read-only checks and stop at the plan. Implement, build candidates or rehearse under existing execution authority. Mark a written plan approved only on its explicit approval. Adjust routine details within the agreed boundaries. Keep blocked decisions and review gates open while independent authorized work proceeds. Close when work and required checks are complete or the human explicitly accepts remaining gaps.

## Coordinate workers

- The root owns the task throughout. Do simple or tightly coupled work directly. Reassess at milestones and when dependencies change. Within existing authority, delegate without waiting to be asked when a bounded assignment clearly saves time or effort after briefing, coordination and verification. Run independent assignments concurrently when that helps. If requested delegation is unavailable, report the limit and keep required independence or isolation gates open.
- Only the root creates workers. Give each one a purpose, allowed actions, owned scope, deliverable and acceptance check. Use [Brief](../brief/SKILL.md) for the handoff. Give concurrent writers exclusive paths or isolated workspaces; sequence dependent edits.
- Choose the model and reasoning effort for the quality the assignment needs, within host controls. Use a strong reasoning model and high effort for creative work or consequential judgment. A lighter model or lower effort suits mechanical refactors and high-volume transformations with reliable checks. Volume alone is no reason to lower capability. If the available worker cannot meet the quality bar, keep that work with the root.
- Workers report results, evidence, blockers and changed assumptions only to the root. They never delegate or contact peers. The root promptly relays changes to affected workers, resolves conflicts and rechecks work that relied on an old assumption.
- Check each deliverable against its acceptance criteria. Return corrections to the same worker while the assignment is open. Once verified, close the worker if the host supports it; otherwise leave it idle. The root verifies the combined result and delivers the final answer.

## Track authorized work

Read the matching record. Report completed, next and blocked work with evidence, distinguishing reported, verified and unknown status. Recheck stale evidence only where it affects readiness, or name the gap. Stop after a status-only snapshot. During authorized execution, give the update and continue unless asked to pause. Save a standalone status update only on request in the existing status location.
