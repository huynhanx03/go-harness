# Go examples

These examples illustrate decisions. Adapt them to the actual caller contract.

## A narrow dependency

A consumer that only looks up an item can declare the behavior it needs if substitution is useful.

~~~go
type itemLookup interface {
    Lookup(context.Context, string) (Item, error)
}
~~~

Keep closing the concrete resource with its owner. If the consumer only ever uses the concrete store, pass the store directly.

## A producer that can stop

For a producer that may outlive its consumer, allow the send to stop on cancellation.

~~~go
select {
case out <- item:
case <-ctx.Done():
    return ctx.Err()
}
~~~

The caller must cancel when it stops consuming and wait for owned producers to finish. The sender cannot assume the cancellation branch wins when both branches are ready.

## A server that drains on SIGTERM

~~~go
func serve(ctx context.Context, server *http.Server, drainTimeout time.Duration) error {
    ctx, stop := signal.NotifyContext(ctx, os.Interrupt, syscall.SIGTERM)
    defer stop()

    serveErr := make(chan error, 1)
    go func() { serveErr <- server.ListenAndServe() }()

    select {
    case err := <-serveErr:
        return fmt.Errorf("serve: %w", err)
    case <-ctx.Done():
        stop() // a second signal ends the process at once
    }

    drainCtx, cancel := context.WithTimeout(context.Background(), drainTimeout)
    defer cancel()
    if err := server.Shutdown(drainCtx); err != nil {
        return errors.Join(fmt.Errorf("drain: %w", err), server.Close())
    }
    return nil
}
~~~

A failed bind returns at once instead of waiting for a signal. The drain uses a fresh context because the first one is already canceled. The function returns only after Shutdown returns, so the caller can then close database pools and flush telemetry.
