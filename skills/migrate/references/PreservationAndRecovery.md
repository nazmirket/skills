# Preservation and recovery

Use this guide to make [Migrate's contract and recovery rules](../SKILL.md) testable. An authorized pause and one transition are sufficient when the work and recovery fit the interruption limit and consumers can switch together. If consumers overlap or writes continue, use the [compatibility sequence](ConcurrentTransitions.md) as well.

## Specify what must survive

1. List the authoritative source, the destination, the transformation revision and which state each covers. Include dependent state that must move or still resolve, such as ownership, permissions, relationships, configuration, file references and unprocessed work. List known exclusions and who may accept them.
2. Describe the mapping by stable identity. For values with different representations, distinguish absent, null, empty and defaulted values when consumers do. Decide what to do with unmapped, invalid and conflicting records before applying changes. Preserve unknown or unrelated fields and permissions under [the preservation contract](../SKILL.md#define-the-transition). Preview unresolved conflicts and resolve the rule instead of choosing a winner silently.
3. Give each invariant a check that can fail: compare identity sets and mapped values against an independent expectation at a defined source boundary; verify relationships and permission behavior through normal consumers; confirm deliberately excluded state did not change. Use representative sanitized cases for edge conditions. Counts and checksums can narrow a discrepancy, but totals alone miss a dropped record paired with a duplicate, and a comparison using the same faulty mapper can repeat its mistake.

## Prove the recovery path

Record the last recoverable boundary, what accepted writes and effects each recovery method can preserve, the time budget, and who can authorize and perform it. Tie the checkpoint for committed progress to the mapping revision and source boundary. Verify it against state on restart. A timestamp or a successful job exit alone cannot establish what committed if the process stopped between writing data and reporting progress.

| State when you stop | Evidence needed before proceeding |
| --- | --- |
| Candidate prepared, old state still authoritative | Discard or repair the candidate within scope. Confirm that old consumers still work and the source includes accepted activity. |
| Target switched, previous version still compatible | Switch back only if the previous version can read the current state or receive a verified replay of all accepted changes and handle completed external effects. Recheck the old path after the return. |
| Target accepted state the old path cannot represent | Stop or constrain new exposure as agreed. Restore with verified catch-up if replay can preserve the required state and effects; otherwise use verified forward repair. An older backup or binary alone would discard accepted work. Escalate if neither recovery path can meet the contract or exceeds authority. |

Rehearse the chosen path using comparable store behavior, permissions, state volume and failure conditions. Open the recovered state with a normal consumer and reconcile it; a backup listing is not a restore test. Before an irreversible step, check the actual recovery inputs, their coverage of accepted writes, and the time and access needed to use them. Follow [Deploy's recovery guidance](../../deploy/SKILL.md#operate-and-recover) when service recovery is in scope.

## Gate the switch and retirement

- At cutover, pin the actual target and versions, verify the expected writer and reader positions, then require reconciliation at the agreed boundary. Record thresholds for state discrepancies, remaining work, time and service health that apply to this transition. Halt affected work on a failed invariant, expired budget or uncertain write outcome. Reconcile what committed before retrying or choosing recovery.
- After switching, verify a normal consumer and any in-scope writes under the new authority. Record the observed window, recovery position and any outstanding jobs or consumers. Keep recovery inputs through the agreed period or acceptance condition. Drop old state, readers and synchronization only under [Migrate's retirement rules](../SKILL.md#rehearse-and-execute).

## Worked example

A project moves access presets from a configuration store to a database. All readers can switch together and the owner allows a 12-minute edit pause. Keep preset IDs, team bindings, and unknown settings. A missing shortcut inherits a default; an explicit empty shortcut disables it. A duplicate preset ID is a stop condition until its ownership is resolved.

Rehearse on sanitized data at the site's expected size. After draining editors, record the source revision and compare a read-only candidate against the exact ID set, team bindings, both shortcut cases, and an unchanged unrelated setting. With a rehearsed three-minute return to the source and one minute of margin, stop the attempted switch at minute eight if checks remain open. After switching, verify allowed and denied reads with the editing pause still in force. If they fail, return to the intact source within scope and verify it before reopening edits. After accepting the first target-only edit, returning to the frozen source requires verified replay; without it, use the rehearsed forward repair path. Record that point before reopening edits and keep the source until the agreed recovery period and consumer checks pass.
