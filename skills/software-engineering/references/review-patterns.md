# Reviewing unnecessary complexity

Use this checklist when reviewing generated or handwritten code. A pattern becomes a finding when it creates a concrete cost or violates a contract. Check existing callers before removing a public boundary.

| Pattern | Signal to investigate | Simpler choice | When the technique earns its cost |
|---|---|---|---|
| Enterprise scaffolding | One validation change crosses empty layers | One owner package | Independent teams with separate release contracts justify coordination |
| Interface per struct | Method sets grow together | Return a concrete type | Stable plugin contract merits compatibility work |
| Interface pollution | Reader stub must implement writes and close | Declare the needed behavior locally | Atomic protocol may require several methods together and larger fakes |
| Excessive injection | Constructor reveals private algorithm steps | Pass real dependencies explicitly | Inject time or transport when outcomes depend on it, keeping wiring visible |
| Premature abstraction | Only one branch works | Concrete operation | Published extension point needs design up front and compatibility tests |
| Excessive decomposition | Transaction order hidden behind jumps | Keep sequence together | Extract rollback or parsing when it hides detail and preserves lifetime |
| Package fragmentation | Exports exist only to reach siblings | Split files within package | Separate dependency or visibility policies justify another API |
| Unnecessary layers | Every layer forwards the same value | Call the owner | Keep transport conversion when external schema changes independently |
| DTOs and mappers | New fields drift between twins | Reuse a safe shape | Public allowlist or presence semantics justify mapping and tests |
| Trivial wrapper | Signature and semantics identical | Inline private call | Compatibility or meaningful defaults justify another maintained name |
| Pass-through service | No rule between transport and store | Direct call from owner | Retain transaction, authorization or coordination logic with behavioral tests |
| Empty constructor | Only copies fields | Literal or zero value | Validate cross-field invariants or allocate resources with cleanup |
| Getters and setters | Arbitrary setters still allow invalid state | Plain field for plain data | Synchronize access or expose a domain transition, defining failure behavior |
| Factories and builders | Fluent mutable setup hides requirements | Literal or ordinary constructor | Staged protocol or runtime driver selection warrants validation and extra types |
| Excessive functional options | Order-sensitive defaults surprise callers | Explicit arguments or Config | Evolving exported API with independent settings warrants documented precedence |
| Generic utility package | Growing imports and unclear ownership | Place near use | Cohesive encoding package with stable semantics can own its own API |
| Premature generics | Constraints harder than the only call | Concrete loop or standard helper | Repeated identical algorithm merits type parameters and broader tests |
| Reflection | Type errors move to runtime | Typed conversion | Plugin metadata or comparison framework needs dynamic handling and diagnostics |
| Excessive mocking | Harmless reorder fails, broken SQL passes | State assertion or small fake | Check interaction when order or count is contractual, with adapter coverage |
| Excessive wrapping | Repeated names or leaked driver contract | Return unchanged within one operation | Add operation and safe identifier at a boundary, expose causes deliberately |
| Duplicate logging | One failure pages multiple times | One responsible terminal reporter | Attempt metrics or distinct audit events need explicit correlation and redaction |
| Context misuse | Work survives timeout or inherits stale values | Pass ctx first and release derived timers | Independent shutdown may need a fresh bounded context and separate owner |
| Goroutine leak | Producer blocks after early return | Synchronous call or cancel and join | Long-lived worker needs supervisor and stop path |
| Channel misuse | Deadlock, double close or send after close | Mutex for coupled state | Streaming handoff needs sender completion and backpressure rules |
| Unnecessary concurrency | Scheduling dominates tiny jobs | Sequential loop | Independent latency-bound calls can overlap if order and errors stay defined |
| Unbounded concurrency | Queue grows with input despite downstream limits | Bound admission before launch | Small statically bounded set can launch directly within budget |
| Resource leak | Descriptors retained across iterations | Close per operation and unwind failures | Ownership transfer requires documented caller cleanup and tests |
| Premature optimization | Aliasing risk without measured gain | Clear implementation and baseline | A measured hot path may pay for pooling with reset and lifetime checks |
| Speculative configuration | Untested combinations become public | Keep a local default | Operational limits controlled by operators need validation and observability |
| Excessive defense | Invalid internal state becomes false success | Validate once at trust boundary | Zero-value contract or concurrent invalidation warrants another check |
| Excessive comments | Commentary contradicts code after edits | Name the decision | Explain ownership, units or surprising constraints and maintain them |
| Unnecessary documentation | Multiple copies of one contract | One canonical API note | Public migration or recovery procedures need discoverable examples and upkeep |
| Mechanical SOLID | More interfaces than decisions | Separate actual reasons to change | Multiple adapters justify a tested behavior boundary |
| Mechanical DRY | Boolean modes encode unrelated rules | Keep independent expressions | One shared financial rounding policy deserves a single authority |
| Mechanical Clean Architecture | Serialization repeated inside one process | Keep policies independent of I/O types where useful | Multiple delivery mechanisms justify adapters with translation cost |
| Mechanical patterns | Type graph larger than behavior | Function or switch | Open-ended strategies can merit registration with failure and version rules |
