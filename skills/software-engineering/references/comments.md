# Comments

Use a comment to keep information the code cannot show. When names or control flow are unclear, fix the code first, and keep the comment only if a constraint remains.

## Worth a comment

- **Why:** the constraint, trade-off or failure that makes the obvious simpler change unsafe.
- **Contract:** what callers rely on and types do not express. Units, ranges, defaults, special values, ownership, ordering, concurrency safety, cancellation, side effects, errors.
- **Invariant:** place it beside the code that maintains it.
- **Surprising algorithm or boundary:** the reasoning, with a tiny example of the tricky case.
- **Workaround:** the affected version or issue, and an observable condition for removing it, such as a minimum dependency version.

If a precise explanation needs many exceptions, reconsider the interface.

## Leave out

- Restated assignments, loops, types and names. Banners over tiny functions.
- Commented-out code that is no longer needed; version control keeps it.
- Broad promises such as "thread safe" or "never fails". State the conditions, and check each claim about concurrency, atomicity, copies or retries against the code, including its failure path.
- Secrets, personal data and private operational details. Investigation notes belong in the issue, procedures in the runbook, and decisions across modules in the design document.
- The same explanation in several places.

## Keep comments true

When behavior, defaults, units, errors or a type change, update the nearby comments and examples in the same change. A comment that contradicts the code is a defect. Leave unrelated comments, license notices and tool directives alone.

## TODOs

- Follow the repository's format. Say what is missing and why it is deferred. Link a real issue or owner when the project tracks them; never invent one.
- A TODO does not replace required validation, authorization, cleanup or a known correctness fix. If you cannot do it in scope, report the risk.

## Go doc comments

- Start with the declared name, directly above the declaration, in complete sentences.
- In a package that others import, give every exported name a doc comment. In an application's own packages, write one where the name and types leave something open: errors, useful zero value, ownership or concurrency.
- Put the package overview in one file. Prefer a testable example to a code sample in prose.
- Keep directives such as go:build and go:generate in their required place and form.

## Examples

~~~go
// Noise, remove it:
// Increment attempts.
attempts++

// Constraint that the arithmetic does not show:
// Reserve one byte for the delimiter required by the upstream protocol.
payloadLimit := maxFrameBytes - 1

// Reason for a step that looks unnecessary:
// The provider may complete a charge after the request times out.
// Reconcile the operation ID before retrying the charge.
return reconcileCharge(ctx, operationID)
~~~

A contract beyond the signature:

~~~go
// ReadPage returns the next page in ascending ID order.
// An empty page means the cursor has reached the end.
// The caller owns the returned slice.
func ReadPage(ctx context.Context, cursor string) ([]Order, error)
~~~
