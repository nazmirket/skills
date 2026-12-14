# Engineering practices

Start with the caller or failure that could prove the change wrong. Use the section that addresses that risk.

## Start at the contract

- Check a caller and an existing test. Preserve unaffected defaults, ordering, output, errors and side effects. Match neighboring APIs for a new entry point.
- Validate external data at entry. Translate provider failures there. Keep useful causes in restricted diagnostics and expose safe, stable distinctions callers can act on. A failed lookup must not look like an empty result.
- Identify who owns cleanup, cancellation and retries. Retry transient failures only when replay is safe. Bound attempts and respect the caller's deadline. A timeout alone cannot establish that a write failed.

For example, a reservation client may need to correct an invalid quantity or choose another workshop if this one sold out. Exercise both through the endpoint. Check distinct error codes, no success payload and no leaked provider details.

## Keep the design proportional

- Consolidate a rule when its callers must change together. Keep similar expressions separate when their policies can diverge. Give a new layer or dependency a job the current implementation needs.
- Name operations by observable behavior. Keep ownership and side effects visible. Explain constraints the code cannot express.
- If several callers coordinate the same steps, design a [module interface](ModuleInterfaces.md) around the outcome. Separate policy from mechanism where they vary independently: a retry rule decides whether to try again; the transport sends the request. A function parameter may be enough.
- When replacing an implementation, run the same caller cases against both. Check failures and cancellation as well as the successful return type.

## Protect transactional state

Identify what must commit together and what competing operations could invalidate. Enforce the invariant with the store's constraints, conditional writes, isolation or locks. Check durability before acknowledging success. A separate read and decrement can sell the last seat twice. An update can succeed with zero rows affected: if a required credit misses its destination, abort the debit too.

After a confirmed retryable abort, retry the whole transaction if replay is safe. After an unknown outcome, reconcile by operation ID or use atomic deduplication. Scope keys to caller and operation, bind them to input and commit the result or its reference with the change.

External sends cannot roll back with a database write. For promised delivery, commit a durable delivery record alongside the change. A worker can crash after sending; use a stable event ID and destination deduplication when duplicates matter.

Exercise the relevant cases on the real test store:

| Failure | Expected result |
| --- | --- |
| Abort after decrement | Original availability, no reservation or confirmation record |
| Two distinct requests compete for the last seat | One reservation, one `sold_out`, zero seats left |
| Lose the commit reply and replay the same key | Original reservation even when sold out; one confirmation record |
| Reuse that key with a different quantity | Conflict, no further writes |
| Lose the send acknowledgement and retry | One observable confirmation if uniqueness is promised; check at the destination |

## Verify the change and its cost

Review the diff against the contract. Check a deterministic rule directly, storage semantics on the actual engine and cross-boundary behavior through the user workflow.

Find the dominant cost before optimizing. Bound concurrency, round trips, copies and retained memory as input grows. Check the new tradeoff: batch size against peak memory, caching against freshness, streaming against cancellation and partial output. [Compare equivalent workloads](../../execute/references/MeasuredImprovement.md) before claiming a gain.
