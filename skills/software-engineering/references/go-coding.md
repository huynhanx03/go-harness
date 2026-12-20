# Writing idiomatic Go code

Apply these patterns within the target module's supported Go version and existing contracts. Fragments illustrate the decision and assume the surrounding types and imports.

## Control flow and errors

Prefer a direct success path when a guard makes the failure clear. Preserve error identity when callers need it.

~~~go
func (s *Service) Confirm(ctx context.Context, id string) error {
    order, err := s.store.Find(ctx, id)
    if err != nil {
        return fmt.Errorf("find order: %w", err)
    }
    if err := order.Confirm(); err != nil {
        return err
    }
    return s.store.Save(ctx, order)
}
~~~

This sequence alone does not guarantee atomicity. If concurrent updates can violate the invariant, use the store's transaction or conditional update contract. Avoid splitting each statement into a forwarding helper.

- Keep error checks close to the operation. Use errors.Is and errors.As for wrapped causes. Decide whether a cause is public before wrapping with %w.
- Return partial results only when the API documents their meaning. Do not silently discard errors from writes, flushes or commits.
- Use panic for exceptional programmer invariants only when appropriate to the package contract. Return errors for expected invalid input.
- Use switch for distinct states when it clarifies branches. Keep a default path for unknown external values. Avoid fallthrough unless it expresses intentional shared behavior.

## Slices and maps

- Append to a nil slice when nil is a valid empty result. Allocate an empty slice when the public contract requires a non-nil empty collection. Check JSON encoding before changing either.
- Use make with a justified capacity estimate when collecting known-size output. Capacity and length are different. Appending can allocate a new backing array.
- A subslice can retain a large backing array. Copy when returning a small long-lived piece whose ownership must be independent. Shallow copies retain nested references.
- Reading a missing map key yields the zero value. Use the comma-ok form when absence differs from a stored zero. Initialize maps before writing. Map iteration order is unspecified.
- Concurrent map access needs synchronization when any access writes. Protect referenced mutable values as well.

~~~go
func availableByID(items []Item) map[string]int {
    quantities := make(map[string]int, len(items))
    for _, item := range items {
        quantities[item.ID] = item.Available
    }
    return quantities
}
~~~

This example assumes IDs are unique. Decide how to handle duplicates when that assumption is not guaranteed.

## Values, pointers and interfaces

- Choose a pointer receiver for mutation or a value that must not be copied. Use a consistent receiver style for a type. Check method sets when assigning to interfaces.
- Prefer values for small immutable data. Use pointers when identity, shared mutation or an optional value is part of the contract.
- Avoid typed nils inside an error or interface result. Return a nil interface explicitly when no value exists.
- Copying a struct containing a mutex or other non-copyable synchronization state can break coordination. Pass the owning pointer.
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

This helper takes ownership of the body and assumes a valid nonnegative limit below the maximum int64 value. Check status and the caller's cancellation policy at the HTTP boundary. A writer whose Close commits data needs explicit finalization error handling.

- Defer after successful acquisition. Defers run at function return. In loops, close each resource per iteration or move the operation into a helper with a distinct lifetime.
- Pass context first to blocking operations. Call the cancel function for derived contexts even when work completes early.
- Keep process exit in main. os.Exit skips deferred cleanup. Return errors from a run function when the application needs orderly shutdown.

## Strings and conversions

- Distinguish bytes from runes. Range over a string yields byte offsets and decoded runes. Check invalid UTF-8 behavior when accepting arbitrary bytes.
- Use strings.Builder for repeated text construction when useful. Do not copy a nonzero builder. Use ordinary concatenation for a few fixed parts.
- Check conversion ranges before narrowing numbers. Use explicit time.Duration units. Parse external values with the appropriate bit width and handle errors.
- Avoid unsafe conversions for presumed speed. Measure allocations and lifetime before changing ownership or representation.

## API and testing boundaries

- Keep handlers responsible for decoding, authorization context and response mapping. Put business rules where all relevant callers can use them.
- Preserve omitted, null and empty JSON fields as required. Check existing clients before changing tags or introducing a new encoder.
- Use table tests for distinct behavior. Name cases by outcome. Avoid assertions that only mirror implementation details.
- Run gofmt, relevant go test and go vet checks. Use race tests for shared state and fuzz tests for parsers when relevant. Report unsupported checks.

## Easily missed behavior

- Use time.Time.Equal for instant equality. A comparison with == also compares representation details such as location and monotonic clock data. Normalize values before using them as map keys when the contract requires instant equality.
- strings.Trim removes a set of characters from both ends. Use TrimPrefix, TrimSuffix or Cut for a literal delimiter. Check the found result when absence changes behavior.
- A break inside a switch or select exits that construct. Use a labeled break or return when the enclosing loop must stop. A closed channel is always ready to receive; check the receive result and exit or disable that case to avoid a busy loop.
- Deferred call arguments are evaluated when the defer statement runs. Closures can observe later variable values. Check named return values and shadowed errors when deferred cleanup changes a result.
- A recover call handles a panic only in the same goroutine when called directly by a deferred function. Place recovery at an owned boundary only when the process policy can safely handle the panic. Report it without leaking sensitive values.
- Preserve the distinction between a missing map key and a zero value when it matters. For type assertions on untrusted or variable inputs, use the comma-ok form and handle the unexpected type.
- Avoid comparing function values except against nil. For enum values received from outside the package, handle unknown values explicitly. Preserve numeric and string values already used on the wire.

## I/O and serialization

- An io.Reader may return both data and an error. Process the returned bytes before handling the error. Treat io.EOF according to the protocol and detect truncated input when a complete frame is required.
- An io.Writer may write fewer bytes than requested. Check both the count and error when the contract requires a complete write. Flush buffered writers and check the flush error before reporting success.
- For JSON, decide how missing, null and zero fields differ. A pointer alone may not distinguish missing from explicit null when decoding. Use a presence-aware representation when the API needs all three.
- Decode bounded input into the intended type. Check decoding errors and reject trailing values when the contract allows exactly one document. Use json.Decoder.UseNumber when decoding arbitrary numbers that must retain integer precision.
- For public payloads, verify field names, omission rules and numeric ranges against existing clients. Serialization tags do not expose unexported fields in encoding/json.
