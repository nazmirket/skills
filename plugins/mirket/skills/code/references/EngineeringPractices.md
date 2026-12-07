# Engineering practices

Apply these principles where the change touches the relevant contract, boundary or state. When they pull in different directions, use the current requirement and a concrete caller or failure case to decide.

## Start at the contract

- **Principle of least surprise.** Trace a caller and an existing test where available. Preserve established defaults, output, errors, ordering and side effects unless the task changes them. Match neighboring APIs when adding a new entry point.
- Parse or validate external data where it enters. Use established types and invariants inside that boundary. Give callers a stable code or type when they must distinguish outcomes such as missing, invalid, conflict and unavailable. A failed lookup must not look like an empty result. Translate provider errors at the boundary, retain useful cause and context in restricted diagnostics and expose only safe details to callers.
- Name who owns cleanup, cancellation and retries. Retry only a transient failure on a replay-safe operation, with a bound on attempts or elapsed time and respect for the caller's deadline. A timeout alone does not establish that a write failed.

For example, an HTTP workshop reservation API could return `422` with `invalid_seat_count` when the caller must correct its input and `409` with `sold_out` when the caller must choose another workshop. Follow the existing API convention. Returning `200` with `success: false` for both can leave a caller treating an error as a reservation. Check both cases through the normal endpoint: assert the status, stable code and absence of a success payload or provider details.

## Keep the design proportional

- **KISS and YAGNI.** Implement the simplest design that satisfies today's contract. Require a present use for a new layer, dependency or extension point.
- **Clean Code.** Name functions for the behavior callers can expect. Keep control flow, ownership and side effects easy to trace. Use comments for constraints the code cannot express.
- **DRY.** Give a shared rule one owner when every caller must change together. Keep similar expressions local when they represent independent rules.
- **Separation of concerns.** Group code by what changes together. For separation of mechanism and policy, put the decision in one place and pass its result to the operation that carries it out. A retry rule can decide whether to retry while the transport sends the request.
- **SOLID.** Apply the single responsibility principle (SRP) by giving a module one reason to change. When behavior already varies, extend it at a stable boundary (open/closed), preserve the caller's contract across implementations (Liskov substitution) and expose only the operations each client needs (interface segregation). Apply the dependency inversion principle (DIP) where policy depends on infrastructure by defining the needed operation in policy terms and supplying its implementation at the boundary. A function parameter can suffice.
- **Design patterns.** Match a pattern to an observed problem. An adapter translates provider formats at entry. A strategy handles interchangeable behavior. Explicit states prevent illegal transitions. Keep a direct implementation when it expresses the rule more clearly.

Use [module interfaces](ModuleInterfaces.md) when the same rule or call sequence has spread across callers.

## Protect transactional state

For a persistent change, identify the invariant and the operations that must commit together. Apply **ACID** at the transaction boundary: use atomicity for all-or-nothing writes, enforce consistency with constraints and application rules, choose isolation that preserves the invariant under competing operations and check the store's durability guarantee before acknowledging success. A capacity check followed by a separate write can let two callers claim the last seat. Use a storage constraint, a conditional write or a lock as the invariant requires.

Distinguish a known abort from an unknown commit outcome. If the store confirms an abort and the failure is retryable, retry the whole transaction when it is safe to replay. If the commit reply was lost, reconcile by a stable operation ID or replay with a key that deduplicates atomically. Scope the key to caller and operation and reject its reuse with different input. Keep the key and result or its reference with the committed change so a replay can return the original result.

An external send cannot roll back with a database write. If a promised effect must survive a crash, use the project's durable delivery mechanism and commit the delivery record alongside the state change. A worker can send successfully and crash before recording delivery; when duplicate delivery matters, use a stable event ID and a destination that can deduplicate.

For example, reserving a workshop seat commits the decrease in available seats, the reservation and any required confirmation record together. Exercise the consequential cases on the real test store:

- Fail after decrementing availability but before commit. Availability stays unchanged, with no reservation or confirmation record.
- Compete for the last seat with two distinct keys. One caller gets a reservation, the other gets `sold_out`, and no seats remain.
- Drop the reply after commit and retry the same key. The caller gets the original reservation even with no seats left, and only one reservation and confirmation record exist. Reuse the key with a different seat count and check for a conflict without further writes.

If the delivery contract requires a unique confirmation, separately test a successful send with a lost acknowledgement and verify that retrying delivers one observable confirmation in total.

## Verify the change and its cost

- Trace the changed path in the diff. Resolve unjustified complexity, duplicated rules and contract surprises before handback. Verify behavior at the narrowest meaningful boundary. Use a deterministic check for a rule, a real integration for storage or framework semantics and a user journey when the contract spans boundaries. Exercise a relevant adverse case, such as an interrupted transaction or two competing writers.
- Bound work where it grows: input size, concurrency, round trips, copies, and retained memory. Fix the dominant cost first. Batching trades memory and latency for fewer calls; caching trades freshness and invalidation for repeated work; streaming trades simpler code for bounded memory. Keep the tradeoff visible at the owning boundary.
- Measure before claiming a performance gain. Compare representative inputs, release or production-like builds, and warm/cold conditions as relevant; keep result semantics constant. Report what changed in latency, throughput, resource use, or query count, and use [the measurement method](../../execute/references/MeasuredImprovement.md) when the request requires a formal comparison.
