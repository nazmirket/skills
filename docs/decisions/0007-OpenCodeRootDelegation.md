# 0007: Keep delegation in the root OpenCode session

**Status:** Superseded as the default by [0008](0008-HostDelegation.md). The restriction remains available with `rootDelegation: true`.

The user's selected root agent owns the task. It keeps simple or inseparable work local and reassesses delegation as dependencies change. It dispatches bounded assignments to existing native children without waiting for an explicit request when the expected gain exceeds the cost of coordination and checking. The root chooses model and effort within host controls, prioritizing the quality the assignment requires. Mirket needs no separately installed worker profiles.

Children communicate only with the root. The root relays material changes to affected children, asks for corrections in the original assignment, and retires each assignment after verifying its result. Completion ends the work; it does not require deleting session history. The root owns integration and the final answer.

Skills supply methods, references and checks for the root or its children to combine within their assignments. Consult the [routing guide](../../skills/execute/references/Routing.md) when looking for guidance. Apply required guidance wherever it is relevant.

Use OpenCode's native parent-child relationship (`parentID`), not agent names, to determine who can delegate. Preserve the host's decisions for root tool calls and deny a native subagent invocation from a child or from a session whose ancestry cannot be verified. The adapter neither registers profiles nor selects a default agent, spawns workers on its own or grants permission. OpenCode owns scheduling, child sessions and result delivery. Revisit this integration if OpenCode changes its child-session or delegation permission contracts.
