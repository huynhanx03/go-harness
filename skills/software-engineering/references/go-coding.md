# Writing idiomatic Go code

Apply these patterns within the target module's supported Go version and existing contracts. Fragments illustrate the decision and assume the surrounding types and imports. For slices, maps and JSON presence, use [Go data ownership](go-data-ownership.md).

## Control flow and errors

Prefer a direct success path when a guard makes the failure clear. Preserve error identity when callers need it.

~~~go
func (s *Service) Confirm(ctx context.Context, id string) error {
    order, err := s.store.GetByID(ctx, id)
    if err != nil {
        return fmt.Errorf("get order: %w", err)
    }
    if err := order.Confirm(); err != nil {
        return err
    }
    return s.store.Save(ctx, order)
}
~~~

This sequence alone does not guarantee atomicity. If concurrent updates can violate the invariant, use the store's transaction or conditional update contract. Avoid splitting each statement into a forwarding helper.

- Inside an application, wrap with %w by default and add the operation that failed. Callers can then still match causes such as context.Canceled with errors.Is or errors.As. Use errors.AsType on supported versions when the target is an error type.
- Decide what to expose at the edge. A library's exported API documents the causes callers may match and hides the rest behind its own error or %v. An RPC or HTTP handler returns an explicit status or response, not a wrapped internal error.
- Return partial results only when the API documents their meaning. Do not silently discard errors from writes, flushes or commits.
- Use panic for exceptional programmer invariants only when appropriate to the package contract. Return errors for expected invalid input.
- Use switch for distinct states when it clarifies branches. Keep a default path for unknown external values. Avoid fallthrough unless it expresses intentional shared behavior.

## Values, pointers and interfaces

- Choose a pointer receiver for mutation or a value that must not be copied. Use a consistent receiver style for a type. Check method sets when assigning to interfaces.
- Prefer values for small immutable data. Use pointers when identity, shared mutation or an optional value is part of the contract.
- A nil pointer stored in an error or other interface makes that interface non-nil. Return a literal nil when there is no value.
- Copying a struct that contains a mutex or other synchronization state breaks coordination. Pass the owning pointer.
- Prefer a concrete return type for ordinary constructors. Return an interface when hiding implementations is itself the API contract.

## Resource scope

~~~go
func readResponse(resp *http.Response, limit int64) ([]byte, error) {
    defer resp.Body.Close()
    body, err := io.ReadAll(io.LimitReader(resp.Body, limit+1))
    if err != nil {
        return nil, err
    }
    if int64(len(body)) > limit {
        return nil, ErrResponseTooLarge
    }
    return body, nil
}
~~~

This helper takes ownership of the body and assumes a valid nonnegative limit below the maximum int64 value. Check status and the caller's cancellation policy at the HTTP boundary.

- Defer after successful acquisition. Defers run at function return. In loops, close each resource per iteration or move the operation into a helper with a distinct lifetime.
- Keep process exit in main. os.Exit skips deferred cleanup. Return errors from a run function when the application needs orderly shutdown.

## Strings and numbers

- Distinguish bytes from runes. Range over a string yields byte offsets and decoded runes. Check invalid UTF-8 behavior when accepting arbitrary bytes.
- Use strings.Builder for repeated text construction when useful. Do not copy a nonzero builder. Use ordinary concatenation for a few fixed parts.
- strings.Trim removes a set of characters from both ends. Use TrimPrefix, TrimSuffix or Cut for a literal delimiter. Check the found result when absence changes behavior.
- Check conversion ranges before narrowing numbers. Use explicit time.Duration units. Parse external values with the appropriate bit width and handle errors.
- Use integer minor units or the project's decimal representation for money when exact arithmetic is required. Avoid comparing calculated floating-point values for exact equality without a justified contract.
- Avoid unsafe conversions for presumed speed. Measure allocations and lifetime before changing ownership or representation.

## Easily missed behavior

- Use time.Time.Equal for instant equality. A comparison with == also compares representation details such as location and monotonic clock data. Normalize values before using them as map keys when the contract requires instant equality.
- A break inside a switch or select exits that construct. Use a labeled break or return when the enclosing loop must stop. A closed channel is always ready to receive; check the receive result and exit or disable that case to avoid a busy loop.
- Deferred call arguments are evaluated when the defer statement runs. Closures can observe later variable values. Check named return values and shadowed errors when deferred cleanup changes a result.
- An unrecovered panic in any goroutine ends the whole process. net/http recovers panics in its own handlers; grpc-go does not, unless the server installs a recovery interceptor. Neither covers goroutines a handler starts.
- A recover call handles a panic only in the same goroutine when called directly by a deferred function. Place recovery at an owned boundary only when the process policy can safely handle the panic, not in business code. Report it without leaking sensitive values.
- For type assertions on untrusted or variable inputs, use the comma-ok form and handle the unexpected type.
- Avoid comparing function values except against nil. For enum values received from outside the package, handle unknown values explicitly. Preserve numeric and string values already used on the wire.

## I/O and serialization

- An io.Reader may return both data and an error. Process the returned bytes before handling the error. Treat io.EOF according to the protocol and detect truncated input when a complete frame is required.
- Check the error from Write. A conforming io.Writer always returns one for a short write, so check the count only when you implement or wrap a Writer. Flush buffered writers and check the flush error before reporting success.
- Decode bounded JSON into the intended type. Check decoding errors and reject trailing values when the contract allows exactly one document. Use json.Decoder.UseNumber when decoding arbitrary numbers that must retain integer precision.
- For public payloads, verify field names, omission rules and numeric ranges against existing clients. Serialization tags do not expose unexported fields in encoding/json.
