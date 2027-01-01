# Go concurrency and lifetime

## Resource lifetime

- Identify who opens, borrows, transfers and closes each resource. Defer cleanup after successful acquisition. On partial startup failure, unwind acquired resources in reverse order. Preserve the original failure and relevant cleanup failures, using errors.Join when supported.
- Close once. When Close commits data, such as a file or buffered writer you wrote to, return its error. Do not retry a failed Close unless the type documents that it is safe: behavior after the first call is undefined for io.Closer, and on Linux a second attempt can close a descriptor that now belongs to someone else.
- To stop, first stop accepting work, then drain in-flight work within a deadline, then release dependencies. Report work that could not finish. For servers and process signals, follow [Go services](go-services.md).

## Starting and bounding work

- Start with a synchronous function that returns its result, and let the caller add concurrency. Parallelize independent work when latency, throughput or streaming justifies it.
- Know who starts, cancels and joins each goroutine before starting it. Cancellation does not wait for completion.
- Bound active work and queued input before launching workers, with a worker pool or a semaphore. A small fixed number of tasks can start directly. Specify whether overload waits, rejects or drops, and how ordering and partial results behave. A group limit can deadlock when tasks wait for work that cannot be admitted.
- Preserve input order with indexed results when callers require it. Completion order can differ.
- With errgroup.WithContext, the first non-nil error cancels the derived context, but Wait still waits for all tasks, so workers must observe cancellation. The derived context is also canceled when Wait returns after success; do not use it afterward.
- Cancellation cannot undo side effects. Decide whether to aggregate independent errors, stop on the first failure or complete all work. Preserve the caller's cancellation cause when it matters.
- Test early consumer exit, blocked senders, peak concurrency and error propagation using synchronization barriers and bounded failure guards. Run the race detector on supported targets. Its results cover executed paths only.

## Choosing synchronization

- Use a mutex for coupled state and a channel for handing over values or streaming. A mutex protects an invariant across the whole check and update. Locking individual reads and writes can still allow a stale decision. Never copy a value that contains a mutex or atomic that has been used, even if it is unlocked now.
- An RWMutex can help read-heavy contention when measurement supports it. Readers must still protect mutable objects referenced by the map or struct. Assigning a map to another variable does not create a snapshot. Concurrent map access needs synchronization when any access writes.
- Use typed atomics for independent counters, or to publish an immutable snapshot that is fully built before the pointer is stored. Two atomic fields do not make one atomic transaction. Use a mutex for coupled state.
- A channel transfers values and can coordinate ownership. Sending a pointer does not make later mutation safe. Buffer size controls queued items, not total retained memory or worker count.
- The sending side closes a channel, once, after all senders finish. Ensure blocked sends and receives can exit when the other side stops. A select can choose a ready send even when cancellation is ready; use a separate protocol when cancellation must take precedence.
- WaitGroup counts work. Call Add before launching the goroutine, or use WaitGroup.Go on supported versions with a function that does not panic. It provides no error propagation or limit.
- Cond waits for a predicate under its lock. Recheck the predicate in a loop after waking.

## Time budgets

- Use time.Duration with explicit units. Use elapsed time from time.Since for local durations. One overall deadline should bound all attempts, including backoff.
- When go.mod says 1.23 or later, the garbage collector reclaims timers and tickers nobody references, so time.After inside a select no longer leaks. Stop a timer or ticker only when a late tick would do harm. For an older go line, stop them always.
- A ticker can drop ticks when the receiver is slow, so do not count ticks as elapsed time. Check timer channel semantics against the go line before copying older drain patterns.
- Cancellation alone cannot interrupt a dependency that ignores its context. Report unfinished work when a budget ends.

## Context boundaries

- Carry the caller's context through request work. Use context.TODO only when the caller cannot yet supply a context and the gap is explicit. Never pass a nil context.
- A child deadline cannot extend the parent's deadline. Call the cancel function of a derived context even when the work completes early.
- Use context.WithoutCancel (Go 1.21) only when work must outlive the request. It retains values and removes the deadline and cancellation. Give detached work its own bounded lifetime and a supervised owner. Use a durable queue or outbox when delivery must survive process failure.
- Store request metadata under private typed keys when an explicit parameter is unsuitable. Keep dependencies and required business inputs in parameters. When using context.AfterFunc, coordinate with the callback if stopping it races with resource cleanup.
