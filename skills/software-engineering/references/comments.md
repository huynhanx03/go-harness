# Clean code comments

Use comments to preserve information a reader cannot reliably infer from the code. Prefer clear names and control flow for explaining ordinary mechanics. Apply this guidance when writing or reviewing comments in any language.

## Decide what to explain

- Explain why a decision exists when the reason is not obvious. Record the constraint, trade-off or failure mode that would make an apparently simpler change unsafe.
- Document public contracts that types cannot express. Include units, valid ranges, ownership, concurrency safety, ordering, cancellation, side effects and error behavior where relevant.
- Explain important invariants and the relationship between operations. Place the comment near the code that maintains the invariant.
- Preserve references to a specific specification, issue or workaround when they are necessary to understand or verify a constraint. Record affected versions and when a workaround can be removed.
- Explain surprising algorithms or boundary conditions with a short description of the reasoning. Use a small example when it exposes the tricky case.
- Keep comments close to their owner. Put package-wide behavior in package documentation and public operation contracts on the public API. Keep operational procedures in the project's runbook.

## Remove noise

- Avoid restating assignments, loops, types and names. If a comment merely translates syntax into prose, remove it.
- If the explanation is needed because names or control flow are unclear, improve the code first. Retain a comment when the underlying constraint still matters.
- Avoid banner blocks for tiny functions, repetitive section labels and comments on every line. Use section headings for genuinely large, cohesive sections.
- Remove commented-out implementations once no longer needed. Use version control for history. Preserve active examples in tests or documentation.
- Update or remove comments when behavior changes. Check examples against current signatures and defaults. Treat contradictory comments as a maintenance defect.
- Avoid unsupported claims such as always safe, thread safe or never fails. State the conditions and scope of the guarantee.

## TODOs and workarounds

- Follow the repository's TODO convention. Describe the outstanding work and why it is deferred. Link a real issue or owner when the project tracks follow-up work.
- Include an observable removal condition for compatibility workarounds, such as the minimum supported dependency version. Avoid inventing issue numbers or dates.
- Do not leave a TODO in place of required validation, authorization, cleanup or a known correctness fix. Surface unresolved risk when it cannot be addressed in scope.

## Go documentation

- Begin an exported declaration's documentation comment with its name. Place it immediately before the declaration. Write complete sentences and use Go doc formatting for paragraphs, lists and code examples. Follow the project language convention. Use the same terminology as the API.
- Document exported types, functions, methods, constants and variables when their behavior is not evident from the declaration. State useful zero values, ownership and concurrency restrictions where applicable.
- Use package documentation to explain a package's purpose and important usage constraints. Keep one package overview in an appropriate file.
- Preserve tool directives such as go:build and go:generate with their required placement and syntax. Avoid inserting explanatory text into directive lines.
- Use examples in test files when executable examples would clarify the public API. Keep example output accurate.

## Examples

A comment that repeats an assignment adds little.

~~~go
// Increment attempts.
attempts++
~~~

The following comment explains a constraint that is not visible in the arithmetic. Use it only when the constraint actually applies.

~~~go
// Reserve one byte for the delimiter required by the upstream protocol.
payloadLimit := maxFrameBytes - 1
~~~

A public contract can explain behavior beyond the signature.

~~~go
// ReadPage returns the next page in ascending ID order.
// An empty page indicates that the cursor has reached the end.
// The caller owns the returned slice.
func ReadPage(ctx context.Context, cursor string) ([]Order, error)
~~~

A workaround needs a removal condition.

~~~go
// Keep the explicit capture for modules using pre-Go 1.22 loop semantics.
for _, item := range items {
    item := item
    t.Run(item.Name, func(t *testing.T) {
        t.Parallel()
        check(t, item)
    })
}
~~~

For a module using Go 1.22 or later semantics, reassess the capture before retaining the workaround. The example assumes a Go test and a relevant closure lifetime.

## Review checklist

- Does the comment explain a reason, contract or constraint that is hard to infer?
- Does it match the code and supported versions?
- Could a better name or simpler structure make the comment unnecessary?
- Are public behavior and ownership documented at the API boundary?
- Does the comment expose secrets, personal data or sensitive operational details?
- Are TODOs actionable and examples accurate? Preserve required license notices and tool directives.

## Explain at the right level

- For an API, describe what the caller can rely on without requiring knowledge of the implementation. Include defaults, failure outcomes, ownership and ordering when they matter.
- For a nontrivial block, describe its purpose and the reason for the approach. Name the invariant or edge case that makes the approach necessary. Explain mechanics when they are genuinely difficult to infer.
- For a field or group of fields, document units, special values, precedence or ownership when the types do not express them. Place a shared explanation above the group when the fields participate in one rule.
- Write the contract before implementation when the design is unclear. If a precise explanation requires many exceptions, reconsider the interface. Verify the explanation against callers, tests and failure paths.
- Read a comment as a promise. Check claims about concurrency, atomicity, copies, cancellation and retries against the actual implementation. Avoid guarantees that only hold on the success path.
- Keep rationale near the decision. Record broader decisions affecting multiple modules in the project's design documentation when available. Avoid duplicating the same explanation in several places.
- Use enough detail to answer the reader's question. Avoid fixed word counts, mandatory comments on every private helper, and mechanically generated descriptions.

## Examples of useful context

A short name can communicate the action while a comment explains the constraint.

~~~go
// The provider may complete a charge after the request times out.
// Reconcile the operation ID before retrying the charge.
return reconcileCharge(ctx, operationID)
~~~

Only add this explanation when the provider's contract supports it. Verify the recovery path and the identity used for reconciliation.

For a complex block, a compact example can clarify the boundary.

~~~go
// Keep the last matching item when IDs repeat.
// For [A:1, B:2, A:3], the retained value for A is 3.
for _, item := range items {
    byID[item.ID] = item
}
~~~

Use the example when duplicate handling is a deliberate rule that a reader might otherwise change. Document output ordering separately if callers depend on it.

## Review feedback

Code review messages can suggest a change without assuming the author's intent. Identify the affected location, explain the consequence and offer a concrete check. Label optional preferences. If an explanation reveals a durable constraint, put it beside the code so future readers can find it.

## When editing existing code

- Recheck nearby comments when changing behavior, defaults, units or error handling. Update affected promises in the same change.
- Review comments on changed fields and callers when a type or return contract changes. Preserve unrelated comments and user edits.
- Keep operational secrets, personal identifiers and private payloads out of comments and examples.
- Prefer a concise explanation of a stable constraint. Keep transient investigation notes in the issue or change discussion.

## Examples of useful and noisy comments

A name can make a calculation self-explanatory.

~~~go
// Calculate the remaining balance.
remainingBalance := balance - reserved
~~~

The comment adds no information when both quantities share the same units and meaning. Remove it.

A comment can explain why a seemingly redundant check matters.

~~~go
// Recheck after acquiring the lock because another worker may have reserved stock.
if available < requested {
    return ErrInsufficientStock
}
~~~

Use this explanation only when the code actually holds the lock and the earlier check can become stale.

A test comment can explain the scenario behind an unusual fixture.

~~~go
// The first write succeeded, but the response was lost before the client received it.
provider.FailAfterCommit = true
~~~

Keep the assertion focused on the recovery behavior. The comment cannot establish that the fake accurately represents the provider.
