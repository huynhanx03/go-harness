# Go examples

These examples illustrate decisions. Adapt them to the actual caller contract.

A consumer that only looks up an item can declare the behavior it needs if substitution is useful.

~~~go
type itemLookup interface {
    Lookup(context.Context, string) (Item, error)
}
~~~

Keep closing the concrete resource with its owner. If the consumer only ever uses the concrete store, pass the store directly.

When the caller may match the underlying cause, attach useful operation context once.

~~~go
item, err := store.Lookup(ctx, id)
if err != nil {
    return Item{}, fmt.Errorf("lookup item: %w", err)
}
~~~

For a public API that promises a stable missing-item error, translate the backend's missing-row error to the public error. Do not expose a private driver cause through wrapping unless it is part of the contract.

To release each response before the next iteration, close it within the operation that consumes it. Defers in the enclosing loop run at function return. Check close errors when the operation commits data.

For a producer that may outlive its consumer, allow the send to stop on cancellation.

~~~go
select {
case out <- item:
case <-ctx.Done():
    return ctx.Err()
}
~~~

The caller must cancel when it stops consuming and wait for owned producers to finish. The sender cannot assume the cancellation branch wins when both branches are ready. Close the channel only after all senders finish.

For retryable cleanup, guard the state with a mutex and set the closed flag after successful cleanup. A failed attempt must leave the resource eligible for retry. A sync.Once is appropriate only when the contract permits one attempt.
