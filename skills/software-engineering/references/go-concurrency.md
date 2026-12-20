# Go concurrency and lifetime

### Resource lifetime and shutdown

- Identify who opens, borrows, transfers and closes each resource. Defer cleanup after successful acquisition. On partial startup failure, unwind acquired resources in reverse order. Preserve the original failure and relevant cleanup failures, using errors.Join when supported.
- Check whether Close commits data or releases a read-only handle. Surface finalization errors when they determine success. If close can be retried after failure, mark it complete only after success. Test repeated successful close and failed close followed by retry. sync.Once alone cannot implement retry after failure.
- Avoid deferring per-item cleanup in a long loop. Close each item at the end of its operation or use a function with a distinct lifetime.
- Stop accepting work, drain in-flight work within a deadline, then release dependencies. Report work that could not finish. Give long-lived workers a clear owner and a completion path.

### Concurrency and backpressure

- Parallelize independent work when latency, throughput or streaming justifies it. Bound active work and queued input. Specify whether overload waits, rejects or drops, and how ordering and partial results behave.
- Protect related shared state with a mutex. Use typed atomics for independent counters. Use channels for ownership transfer or streaming when they clarify the protocol. Protect invariants across the whole update.
- Identify who starts, cancels and joins each goroutine. Cancellation does not wait for completion. Register work before launching it. WaitGroup.Go requires a function that does not panic and provides no error propagation or concurrency limit.
- Ensure blocked sends and receives can exit when consumers stop. The owner closes a channel only after all senders finish. A select can choose a ready send even when cancellation is ready. Use a separate protocol when cancellation must take precedence.
- Test early consumer exit, peak concurrency and error propagation using synchronization barriers and bounded failure guards. Run the race detector on supported targets. Its results cover executed paths only.

## Choosing synchronization

- A mutex protects an invariant across the whole check and update. Locking individual reads and writes can still allow a stale decision. Do not copy values containing an in-use mutex or atomic.
- An RWMutex can help read-heavy contention when measurement supports it. Readers must still protect mutable objects referenced by the map or struct. Assigning a map to another variable does not create a snapshot.
- Atomic publication can expose an immutable snapshot. Fully initialize it before storing the pointer and do not mutate it afterward. Two atomic fields do not make one atomic transaction. Use a mutex for coupled state when that is simpler.
- A channel transfers values and can coordinate ownership. Sending a pointer does not make later mutation safe. Buffer size controls queued items, not total retained memory or worker count.
- WaitGroup counts work. Register before launch and wait only after the relevant registration. Cond waits for a predicate under its lock. Recheck the predicate in a loop after waking. A signal does not prove the condition is true.

## Fanout and errors

- Preserve input order with indexed results when callers require it. Completion order can differ. Define how partial results are exposed on failure.
- Bound admission before launching workers. A fixed worker pool or a semaphore can express the bound. A group limit can deadlock when tasks wait for work that cannot be admitted. Trace the dependency graph.
- With errgroup.WithContext, the first recorded non-nil error cancels the derived context. Wait still waits for all registered tasks. Workers must observe cancellation. The derived context is canceled when Wait returns even on success.
- Cancellation cannot undo side effects. Decide whether to aggregate independent errors, stop on the first failure or complete all work. Preserve the caller's cancellation cause when it matters.
- For pipelines, a single owner closes each output after all producers exit. Cancel upstream when a consumer stops early. Test blocked senders, failed workers and empty input.

## Time budgets

- Use time.Duration with explicit units. Use elapsed time from time.Since for local durations. One overall deadline should bound all attempts, including backoff.
- Stop timers and tickers when their owner exits. A ticker can drop ticks when the receiver is slow, so do not count ticks as elapsed time. Check timer channel semantics against the supported Go version before copying older drain patterns.
- Bound shutdown independently of an already-canceled request. Drain work within the budget and report unfinished work. Cancellation alone cannot interrupt a dependency that ignores its context.

## Context boundaries

- Carry the caller's context through request work. Use context.TODO only when the caller cannot yet supply a context and the gap is explicit. Never pass a nil context.
- A child deadline cannot extend the parent's deadline. Cancel derived contexts when their work finishes. Include retries and backoff in the overall budget.
- Use context.WithoutCancel only when work must outlive the request. It retains values and removes the deadline and cancellation. Give detached work its own bounded lifetime and a supervised owner. Use a durable queue or outbox when delivery must survive process failure.
- Store request metadata under private typed keys when an explicit parameter is unsuitable. Keep dependencies and required business inputs in parameters. When using context.AfterFunc, coordinate with the callback if stopping it races with resource cleanup.
