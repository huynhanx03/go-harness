# Sources: Go

Provenance for maintainers. SE is `software-engineering/references/`, T is `testing/references/`. "Local run" means a small program was compiled and executed with Go 1.23.0, and with newer toolchains where named. GitHub pages were read through their raw files. The date is the day the page was fetched.

| Rule (short) | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Get-prefix and short-name rules removed; Naming owns them | SE go-design | in-memory accessors only; a remote call keeps a verb | https://google.github.io/styleguide/go/decisions#getters | 2026-12-25 |
| Wrap with %w by default; decide exposure at the edge | SE go-coding | inside an application; a library documents what callers may match | https://google.github.io/styleguide/go/best-practices#error-extra-info, https://github.com/uber-go/guide/blob/master/style.md#error-wrapping, https://go.dev/blog/go1.13-errors | 2026-12-25 |
| Check only the error from Write | SE go-coding | callers of an io.Writer; implementers still count bytes | https://pkg.go.dev/io#Writer | 2026-12-25 |
| Unrecovered panic ends the process; net/http recovers, grpc-go does not | SE go-coding | grpc-go 1.84.0 `server.go` read | https://go.dev/ref/spec#Handling_panics, https://pkg.go.dev/net/http#Handler | 2026-12-25 |
| Do not recover in business code | SE go-coding | default; keep a service's existing interceptor | https://google.github.io/styleguide/go/best-practices#checks-and-panics | 2026-12-25 |
| Do not retry a failed Close | SE go-concurrency | unless the type documents it | https://pkg.go.dev/io#Closer, https://man7.org/linux/man-pages/man2/close.2.html | 2026-12-25 |
| Prefer synchronous functions | SE go-concurrency | default | https://go.dev/wiki/CodeReviewComments#synchronous-functions | 2026-12-25 |
| Never copy a used mutex or atomic | SE go-concurrency | also when unlocked | https://pkg.go.dev/sync#Mutex | 2026-12-25 |
| Unstopped timers and tickers are collected | SE go-concurrency | go line 1.23 or later | https://pkg.go.dev/time#After, https://go.dev/doc/go1.23 | 2026-12-25 |
| Assignment aliases a slice, copy and Clone do not | SE go-data-ownership | always; local run | https://go.dev/ref/spec#Appending_and_copying_slices | 2026-12-25 |
| Preallocate only when the size is known | SE go-data-ownership | other estimates need a measurement; Uber is more liberal | https://google.github.io/styleguide/go/best-practices#vardeclsize | 2026-12-25 |
| RawMessage separates absent from null | SE go-data-ownership | fresh target value; rests on the local run and `go doc`, not on a stated rule | https://pkg.go.dev/encoding/json#RawMessage | 2026-12-26 |
| Raising the go line changes behavior | SE go-design | 1.22, 1.23, 1.25 | https://go.dev/doc/go1.22, https://go.dev/doc/go1.23, https://go.dev/blog/container-aware-gomaxprocs | 2026-12-25 |
| Config struct before functional options | SE go-design | options stay for public APIs with many settings | https://google.github.io/styleguide/go/best-practices#variadic-options | 2026-12-25 |
| Default to internal packages | SE go-design | servers and commands, not libraries | https://go.dev/doc/modules/layout | 2026-12-25 |
| replace works only in the main module | SE go-dependencies | service yes, library users no | https://go.dev/ref/mod#go-mod-file-replace | 2026-12-25 |
| govulncheck misses reflection calls | SE go-dependencies | source mode | https://pkg.go.dev/golang.org/x/vuln/cmd/govulncheck#hdr-Limitations | 2026-12-25 |
| Set a gRPC deadline where a chain starts | SE go-integrations | every client | https://grpc.io/docs/guides/deadlines/ | 2026-12-25 |
| A returned downstream error carries its status code | SE go-integrations | grpc-go, also when wrapped; `status.FromError` and `server.go` read in 1.67.1 and 1.84.0 | https://github.com/grpc/grpc-go/blob/master/Documentation/anti-patterns.md, https://pkg.go.dev/google.golang.org/grpc/status#FromError | 2026-12-25 |
| Use grpc.NewClient, no blocking dial | SE go-integrations | new clients, grpc-go 1.63 or later | https://github.com/grpc/grpc-go/blob/master/Documentation/anti-patterns.md | 2026-12-25 |
| A Viper flag binding is read on access | SE go-integrations | Viper with pflag | https://github.com/spf13/viper#working-with-flags | 2026-12-25 |
| Set span status; do not rely on RecordError alone | SE go-observability | OpenTelemetry Go; the Go method is not marked deprecated yet | https://opentelemetry.io/blog/2026/deprecating-span-events/, https://pkg.go.dev/go.opentelemetry.io/otel/trace#Span | 2026-12-25 |
| Leave handled errors off the span status | SE go-observability | status "Development" in the conventions | https://github.com/open-telemetry/semantic-conventions/blob/main/docs/general/recording-errors.md | 2026-12-25 |
| The default propagator does nothing | SE go-observability | OpenTelemetry Go | https://pkg.go.dev/go.opentelemetry.io/otel#GetTextMapPropagator | 2026-12-25 |
| Server timeouts are off by default; MaxBytesReader for requests | SE go-services | net/http servers | https://pkg.go.dev/net/http#Server, https://pkg.go.dev/net/http#MaxBytesReader | 2026-12-25 |
| Drain on SIGTERM; wait for Shutdown to return | SE go-services, go-examples | net/http; local run with a signal, a slow drain and a failed bind | https://pkg.go.dev/net/http#Server.Shutdown, https://pkg.go.dev/os/signal#NotifyContext, https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ | 2026-12-25 |
| GracefulStop with a budget, then Stop | SE go-services | gRPC servers | https://grpc.io/docs/guides/server-graceful-stop/, https://pkg.go.dev/google.golang.org/grpc#Server.GracefulStop | 2026-12-25 |
| GOMAXPROCS follows the CPU limit | SE go-services | Go 1.25 and go line 1.25; before that set it; `go doc runtime.GOMAXPROCS` read in 1.27.4 | https://go.dev/blog/container-aware-gomaxprocs | 2026-12-26 |
| GOMEMLIMIT 5 to 10 percent below the container limit | SE go-services | Go 1.19 or later, fixed limit, Go is the only large consumer | https://go.dev/doc/gc-guide#Memory_limit | 2026-12-26 |
| go test runs only some vet checks | SE go-verification | subset read in 1.23.0 and 1.27.4; local run with a lost cancel | https://pkg.go.dev/cmd/go#hdr-Test_packages | 2026-12-26 |
| -coverpkg for tests at a higher layer | SE go-verification, go-refactoring; T go | default covers only the tested package; local run | https://pkg.go.dev/cmd/go#hdr-Testing_flags | 2026-12-26 |
| B.Loop distorts results before 1.26 | SE go-verification | Go 1.24 and 1.25 | https://go.dev/doc/go1.26, https://go.dev/blog/testing-b-loop | 2026-12-25 |
| Tests before refactoring; refactoring apart from behavior | SE go-refactoring | default; small local cleanups may travel along | https://google.github.io/eng-practices/review/developer/small-cls.html | 2026-12-25 |
| Rename with gopls, then search for what types cannot see | SE go-refactoring | gopls answers for one build configuration | https://go.dev/gopls/features/transformation, https://go.dev/gopls/features/navigation | 2026-12-25 |
| One atomic change, or add, migrate, delete | SE go-refactoring | all callers in the repository, or not | https://go.dev/talks/2016/refactor.article | 2026-12-26 |
| New parameter or interface method breaks users | SE go-refactoring | published modules | https://go.dev/blog/module-compatibility | 2026-12-25 |
| In-package or external test package | T go | follow the package; external suits a library API | https://google.github.io/styleguide/go/decisions#test-same-package, https://pkg.go.dev/testing | 2026-12-25 |
| No production hook only for a test | T go | the source bans test-only back doors in interfaces; polling instead is own judgment | https://google.github.io/styleguide/go/decisions#interfaces | 2026-12-25 |
| t.Fatal and require only on the test goroutine | T go | always | https://pkg.go.dev/testing#T.FailNow, https://github.com/stretchr/testify#require-package | 2026-12-25 |
| synctest from 1.25, without real network I/O | T go | 1.24 needs an experiment flag | https://go.dev/doc/go1.25, https://go.dev/blog/synctest | 2026-12-25 |
| -count repeats one shuffled order | T go | `testing.go` read in 1.27.4 | https://pkg.go.dev/cmd/go#hdr-Testing_flags | 2026-12-25 |
| Package inventory is for libraries and numeric code | T go-case-design | not services, which are tested from their entry point | https://go.dev/doc/modules/layout | 2026-12-25 |
