# Go runtime symptoms

Read what the service already exports. Default metrics and crash output answer most questions without a profile. Read metrics per pod, against the same pod in a healthy period or a healthy peer; no fixed threshold means anything alone.

## Default metrics

Names come from the common Prometheus client. Check that they exist before concluding.

| Question | Read |
| --- | --- |
| Goroutine leak? | `go_goroutines` keeps rising while the request rate is flat, and does not fall when traffic does |
| Heap growing? | the low points of `go_memstats_heap_alloc_bytes` rise from cycle to cycle; peaks only show the collector's rhythm |
| More allocation after a release? | `rate(go_memstats_alloc_bytes_total[5m])` per request, old version against new |
| Memory outside the Go heap? | `process_resident_memory_bytes - (go_memstats_sys_bytes - go_memstats_heap_released_bytes)` grows: suspect cgo or mapped files |
| Short of CPU? | `rate(process_cpu_seconds_total[5m])` against the container limit, plus throttled periods |
| Out of file descriptors? | `process_open_fds / process_max_fds` |
| Waiting for a database connection? | `rate(go_sql_wait_count_total[5m]) > 0` while `go_sql_in_use_connections` equals `go_sql_max_open_connections`; only present if the service registers the pool collector |
| Restarted? | `process_start_time_seconds` changed |
| Which Go version? | the `version` label of `go_info` |

**Pool exhaustion** makes every endpoint that uses the pool slow at once, while the database itself can look idle. The cause is whoever holds connections too long: a slow query, a long transaction or unclosed rows. A larger pool is not the finding.

## Crash output

| Text | Meaning |
| --- | --- |
| `http: panic serving ...` | the HTTP server recovered this panic. One request failed; the process is alive. It does not explain a restart. |
| `panic: ...` then a goroutine trace, exit 2 | an unrecovered panic, often in a goroutine started without recovery. The process ended. |
| `fatal error: concurrent map writes` (or `read and map write`) | a data race. It cannot be recovered, so recovery middleware does not help. |
| `goroutine stack exceeds ...-byte limit` | endless recursion. It cannot be recovered. |
| `fatal error: all goroutines are asleep - deadlock!` | nothing in the process can run. A server with open listeners rarely prints this, so its absence does not exclude a deadlock. |
| no Go text, exit 137 | killed from outside. Check for an OOM kill in the container status. |

By default a crash prints only the failing goroutine. For a data race, that goroutine may be the victim; look for the other code that writes the same value.

## Goroutine dump

Use one only if it already exists in a log or an attachment.

- Group goroutines by identical stack and count them. Hundreds waiting on one line point to the bottleneck.
- `[chan receive, 12 minutes]` gives the wait reason and how long it has lasted. The time appears only after about a minute of waiting.
- `[semacquire]` or `[sync.Mutex.Lock]` marks a waiter. The holder is the goroutine that is inside the locked section and doing something else, such as `[IO wait]`.
- One dump shows waiting, not a leak. A leak needs two dumps, or `go_goroutines` over time.

## CPU and memory limits in a container

- **GOMAXPROCS.** Before Go 1.25, or when `go.mod` declares an older version, it defaults to the node's core count. A small CPU limit then causes throttling and slow tails. From 1.25 on Linux it follows the CPU limit, rounded up and at least 2. An explicit setting overrides both. Newer clients export `go_sched_gomaxprocs_threads`.
- **GOMEMLIMIT** is a soft target for memory that Go manages. It does not count cgo memory and does not prevent an OOM kill. Set close to the live heap, it makes the collector run constantly: CPU rises and latency grows while memory looks stable.

## Uneven load between pods

A gRPC client by default uses one connection to one address. Behind a virtual service address, all of its calls then reach the same pod. Compare request rate per pod before blaming code for one hot pod.

## When metrics do not decide

Name the evidence that would, and leave the capture to a person. A restart destroys all of it.

| Symptom | Evidence to request |
| --- | --- |
| Hang | goroutine dump |
| Memory growth | two heap profiles taken apart in time, compared |
| Slow, high CPU | CPU profile |
| Slow, low CPU | trace of the slow request first, then a goroutine dump or a block profile |

- A heap profile shows where live objects were allocated, not what keeps them alive.
- A mutex profile points at the holder's unlock; a block profile points at the waiter.
- Both are empty unless the service turned them on, so an empty one is not a clean one.
