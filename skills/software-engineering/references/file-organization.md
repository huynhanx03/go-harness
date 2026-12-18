# File organization

Make related declarations easy to find and review. Follow an established repository layout when it is coherent. For a new Go file, use the following order as a starting convention and adjust it to the file's purpose.

## Go declaration order

1. Package documentation when appropriate, package declaration and imports.
2. Constants and package variables that define the file's policy or public errors.
3. Main types, including their structs and interfaces.
4. Constructors and the methods that operate on those types.
5. Supporting functions and private helpers.

This order is a readability convention. Go allows top-level declarations in any order. Keep a small related type, its constants and its methods together when that makes the contract easier to understand. Keep initialization dependencies explicit and avoid side-effectful init functions.

## Structs and DTOs

- Place a type before its first significant use where practical. Group related types near the behavior they describe. Avoid a large block of unrelated structs at the top of every file.
- Keep request and response DTOs near the transport boundary that owns their schema. Separate them when visibility, validation or compatibility differs from the domain model.
- Keep a small private request struct in the handler file when it has one owner. Extract a focused file such as order_request.go when several related handlers share the contract or it grows independently.
- Keep domain invariants with the domain type or use case. Avoid a global dto, models or types package that collects unrelated shapes.
- Group interface declarations around the consumer that needs them. Keep published interfaces stable.

## Constants and variables

- Place short groups of related constants near their type or policy. Put file-wide limits near the top when readers need them throughout the file.
- Create a focused constants file only when a coherent group has an independent owner or is shared across files. Prefer a specific name such as retry_policy.go or order_status.go when it also owns the behavior.
- Use const groups for related values. Give typed enumerations a meaningful type where appropriate. Check serialized values and iota ordering before changing a published constant.
- Keep sentinel errors near their owning API. Avoid mutable package globals for dependencies or request state. If a shared variable is necessary, document ownership and synchronization.
- Avoid a catch-all constants.go, variables.go or utils.go containing unrelated concerns. A small package with genuinely shared constants can use constants.go if that matches local conventions.

## Example

A small order package can keep its core behavior together.

~~~text
orders/
  order.go              Order, Status, transitions
  order_test.go         behavior tests
  service.go            use-case coordination
  service_test.go       service contract tests
  http.go               handlers and private request/response shapes
  http_test.go          HTTP contract tests
~~~

A growing transport contract may justify order_request.go and order_response.go. A status type with several stable values and transitions may justify order_status.go. Keep these in the same package until visibility, dependencies or ownership justify a new package.

## Review

- Can a reader find the type, policy constants and operations without searching many unrelated files?
- Does each new file have a coherent responsibility and a clear name?
- Would moving a declaration change initialization, build tags, generated code or public import paths?
- Are DTOs scoped to their actual external contract?
- Are tests and examples still discovered? Avoid file churn solely to enforce a preferred order.
