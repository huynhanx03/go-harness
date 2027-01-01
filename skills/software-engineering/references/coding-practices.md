# Writing clear code

Use these decisions while writing or changing functions. Failures, resources and refactoring are in [Shared engineering](shared-engineering.md).

## Control flow

- Handle invalid input and failed operations where they are detected. A guard clause helps when it leaves the main path easy to follow.
- Keep branches of one decision together. A long run of early returns can hide a state machine; use an explicit state dispatch when the states are distinct.
- Keep a loop body focused on one operation. Check empty input, boundaries, ordering, duplicates and partial progress.
- Prefer direct iteration. Use a transformation facility when its behavior and allocation cost fit the language and the workload.
- Avoid expressions with hidden side effects, nested ternaries and stacked negations. Name a predicate when the name makes the decision clearer.

## Functions and methods

- Give each function one coherent purpose. Keep a sequence together when ordering, transaction scope or cleanup is part of its meaning.
- Keep arguments explicit. Group values that form a real invariant or an established concept. Avoid boolean arguments whose meaning is invisible at the call site.
- Separate calculation from side effects when that makes the rule testable. Keep them together when the split would hide the order or duplicate state.
- Make mutation and ownership visible in the API. Return the outcome the caller needs and keep failure information.
- Keep public APIs small. Document preconditions, units, ownership and meaningful errors.

## Data and state

- Choose a representation that makes invalid combinations impossible: one state type instead of several independent flags.
- Define invariants at construction and at transitions. Return a copy or a read-only view when exposing internal state would let a caller break them.
- Distinguish missing, empty, zero and failed where they mean different things, through serialization and persistence too.
- Choose collections by required operations and ordering. Check duplicate keys, stable order, aliasing and bounds. Account for memory when collecting a stream.
- Treat units, numeric ranges and rounding as part of the contract. Check overflow and conversions. Use the project's exact monetary type for money.
