# File organization

Follow the repository's layout when it is coherent. Do not move code only to match a preferred order.

## Go declaration order

A readable starting order for a new file. Go allows any order, so adjust it when a small type, its constants and its methods read better together.

1. Package documentation when appropriate, package clause and imports.
2. Constants and package variables that define the file's policy or public errors.
3. Main types.
4. Constructors, then methods grouped by receiver, exported ones first and in rough call order.
5. Supporting functions and private helpers.

Keep initialization explicit and avoid init functions with side effects.

## Types and DTOs

- Place a type near the behavior it supports. Avoid a block of unrelated structs at the top of a file.
- Keep request and response types near the transport boundary that owns their schema. Separate them from the domain type when visibility, validation or compatibility differs.
- Keep a small private request struct in its handler file. Give it a file such as order_request.go when several handlers share it or it grows on its own.
- By default, keep types and domain invariants next to their owner instead of in a catch-all dto, models or types package, which grows without a clear owner. Where the repository already has such a package, follow it.
- Group interfaces with the consumer that needs them. Keep published interfaces stable.

## Constants and variables

- Put related constants near their type or policy, and file-wide limits near the top.
- Give a shared group its own file only when it has one owner. Prefer a specific name such as retry_policy.go or order_status.go. Avoid constants.go, variables.go or utils.go that collect unrelated things, unless that is the local convention.
- Use a typed const group for related values. Check serialized values and iota order before changing a published constant.
- Keep sentinel errors near their API. Avoid mutable package globals; if one is needed, document its owner and synchronization.

## Example

~~~text
orders/
  order.go              Order, Status, transitions
  order_test.go         behavior tests
  service.go            use-case coordination
  service_test.go       service contract tests
  http.go               handlers and private request/response shapes
  http_test.go          HTTP contract tests
~~~

Split into order_request.go or order_status.go when that part grows. Keep them in one package until visibility, dependencies or ownership need another.

Before moving a declaration, check initialization, build tags, generated code, test discovery and public import paths.
