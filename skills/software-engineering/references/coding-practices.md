# Writing clear code

Use these decisions when implementing or changing code. Keep the behavior and failure paths visible to the next reader.

## Control flow

- Handle invalid input and failed operations near the point where they are detected. Guard clauses help when they leave the main path easy to follow.
- Keep related branches together when they describe one decision. A long sequence of early returns can hide the shape of a state machine. Use an explicit state dispatch when the states are genuinely distinct.
- Keep loop bodies focused on one operation. Extract a named policy when its details obscure traversal. Check empty input, boundaries, ordering, duplicate values and partial progress.
- Prefer direct iteration when it expresses the operation clearly. Use a transformation or filtering facility when its behavior and allocation cost fit the language and workload.
- Avoid clever expressions with hidden side effects, deeply nested ternaries and conditions that require readers to reconstruct several negations. Name a predicate when it makes the decision clearer.

## Functions and methods

- Give each function a coherent purpose. Keep a sequence together when ordering, transaction scope or cleanup is part of its meaning.
- Extract when a name communicates a domain decision, when a detail can change independently, or when a distinct lifetime needs a boundary. Inline a private helper that only adds navigation.
- Keep arguments explicit. Group values when they form a real invariant or an established concept. Avoid a growing bag of unrelated options or booleans whose meaning is unclear at call sites.
- Separate calculation from side effects when it makes the rule independently testable. Keep a simple operation together when separating it would obscure the order or duplicate state.
- Avoid surprising mutation. Make ownership and mutation visible in the API. Return the outcome needed by the caller and preserve failure information.
- Keep public APIs small and stable. Document preconditions, postconditions, units, ownership and meaningful errors. Preserve compatibility when changing signatures.

## Data and state

- Choose a representation that makes valid states clear. Use an explicit variant or state type when independent flags permit contradictory combinations.
- Define invariants at construction and at transitions. Keep mutable state with its owner. Return copies or read-only views when exposing internal state would let callers break those invariants.
- Distinguish missing, empty, zero and failed results where they carry different meanings. Preserve these distinctions across serialization and persistence.
- Choose collections by required operations and ordering. Check duplicate keys, stable order, aliasing, copying and bounds. Account for memory growth when collecting a stream.
- Prefer straightforward data structures until a measured workload or a required complexity bound justifies a different one. Consider worst-case input at trust boundaries.
- Treat units, numeric ranges and rounding as part of the contract. Check overflow and conversions. Use the project's exact monetary representation where required.

## Failure handling

- Validate at the boundary that has enough information. Keep domain rules with their owner. Recheck mutable conditions inside the operation that commits the change.
- Preserve meaningful errors and add context at a boundary where it helps diagnosis. Avoid logging the same failure at every layer. Keep secrets out of error messages.
- Account for partial success. Identify which effects have already happened and whether recovery is safe. Check finalization and commit errors that can change the outcome.
- Make cancellation and time budgets explicit for blocking work. Cleanup must still have an owner when the caller stops waiting.

## Scope and verification

- Reuse existing conventions and dependencies when they fit. Introduce a dependency only for a concrete capability with acceptable maintenance and deployment costs.
- Refactor in coherent steps. Capture current behavior first, preserve side-effect order and remove artifacts made unused by the change. Keep unrelated formatting out of the diff.
- Derive test expectations from requirements and examples. Exercise the success path, a meaningful boundary and a failure path. Verify at the highest useful boundary and use focused lower-level tests for hard-to-reach logic.
- Review the final diff for invented behavior, unused abstractions, unsafe defaults, hidden side effects and missing checks. Report unrun checks accurately.
