# Module interfaces

Open this guide when choosing a module boundary or when callers need to know too much about how an operation works. A useful interface puts a complete caller job behind a small set of stable obligations. Its depth comes from the work and decisions it saves callers, regardless of the number of methods or lines.

## Work through a caller's job

1. Trace a real caller from input to result. List the decisions it must get right: valid inputs and defaults, step order, failure handling, effects and guarantees such as output order or resource limits. A short signature can still make a caller manage all of these.
2. Compare the current path with one that puts the shared rule behind a task-oriented operation. If removing a wrapper just removes a hop, keep the direct call. If its removal makes several callers reconstruct a rule or unsafe sequence, the wrapper is doing useful work. Keep distinct product rules separate even if their implementations look similar.
3. Keep the facts callers rely on in the supported interface. Keep storage models, provider formats and internal steps private. At a serialized boundary with independent consumers, use one authoritative contract and check actual responses against it, including relevant defaults, nulls and errors. A local type check cannot catch a changed wire value.

## Point dependencies toward the rule

- Call stable in-process code directly. Add an adapter where there is a concrete translation, a provider change to contain, or an external dependency that prevents exercising the behavior reliably. A wrapper that forwards every method of an SDK gives callers another interface to learn.
- Define the capability in the terms of the policy that needs it. Construct the concrete client and supply its adapter where the application wires dependencies together. A function parameter can suffice. The policy can call infrastructure at runtime without importing its client, request options or error classes.
- Keep setup for tests out of the public interface. Exercise the same operation callers use. Isolate time or an external service at an internal seam where needed, and check the real adapter separately when its behavior matters. For failure and commit guarantees, use [transactional state](EngineeringPractices.md#protect-transactional-state).

## Example: quote a delivery

A parcel screen and a batch manifest both need a delivery quote. Each currently looks up a zone, selects a weight band, reads a rate and adds a remote-area fee. Both need changing when the fee rule changes. A wrapper for `loadRate` leaves the sequencing and fee in the callers.

Give the quote module `quoteDelivery(parcel, destination)`. It owns the zone, weight band and fee rules and returns a quote or a known failure such as `unsupported_destination` or `quote_unavailable`. The only provider capability it needs is `rateFor(zone, band)`. An adapter handles the provider's request and response and translates an outage; the two callers can still present the outcome differently.

Verify a supported remote destination against a worked amount: an 800-cent rate plus a 200-cent fee returns 1,000 cents. Exercise an unsupported destination and a provider outage to prove they stay distinguishable. In the diff, a change to the fee rule should touch its owner without changing either caller. If the boundary already has supported callers, use [Refactor](../../refactor/SKILL.md) to preserve their contract while changing the implementation.
