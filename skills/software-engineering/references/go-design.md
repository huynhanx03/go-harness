# Go design

### Versions and idioms

- Inspect go.mod, go.work, build tags, CI and the selected compiler. A toolchain preference, module language version and minimum supported deployment can differ. Check API availability on the oldest supported runner. Report conflicting evidence before changing versions.
- Go 1.18 adds generics and fuzzing. Go 1.19 adds typed atomics. Go 1.20 adds errors.Join and cancellation causes. Go 1.21 adds slices, maps, cmp, log/slog and context.WithoutCancel. Go 1.22 adds ServeMux method and wildcard patterns. Go 1.23 adds range over iterator functions. Go 1.24 adds testing.B.Loop and testing.T.Context. Go 1.25 adds WaitGroup.Go and testing/synctest. Go 1.26 adds errors.AsType. Go 1.27 supports generic methods. Adopt features when they clarify the operation and the supported version permits them.
- Raising the go line in go.mod changes behavior, not only the available APIs: loop variables declared with := become per iteration at 1.22, timer channels change at 1.23, and the default GOMAXPROCS follows the container CPU limit at 1.25. Make the bump its own change.
- Prefer concrete types and ordinary loops for simple work. Use type parameters for a shared algorithm across types, and interfaces for behavior. Prefer an ordinary function when a generic method gains nothing from the receiver. Respect iterator early stop.
- Prefer a supported standard library API when it preserves behavior. Before replacing a loop, helper or encoder, check nil versus empty, ordering, aliasing, error semantics and wire output.
- Scope modernization to the requested change. Record a deferred migration only when it has a concrete reason and a useful follow-up.

### Packages, APIs and construction

- Name packages for coherent responsibilities. Split files within a package before adding packages just to expose private steps. Avoid unrelated utils packages. For all other names, follow [Naming](naming.md).
- Return concrete types when callers benefit from their methods. Define narrow interfaces at the consumer when substitution or a protocol warrants them. Preserve published interfaces when evolving APIs.
- Avoid import cycles by identifying the actual consumer of a behavior. Move the small contract to the owner that needs it. Avoid a shared package that imports back into its consumers.
- Keep package APIs narrow. In a server or command, default to internal: nothing outside the module should import its logic. Split components when ownership or release boundaries justify the coordination cost.
- Prefer named fields for composition. Embed when promoted methods belong to the public contract. Make zero values useful where practical. Use a constructor for invariants, acquisition or required defaults. Plain data can use a literal.
- Pass plain parameters first, then a config struct when there are many or callers need to inspect them together. Keep functional options for a public API with many independent optional settings, because they cost more code and need defined precedence. Avoid factories or builders that only copy fields.
- Construct dependencies at startup. Keep a function parameter for a genuinely variable policy when a full interface would add little value. Avoid package globals for mutable dependencies.
- Use structs for coherent data. Put behavior where it protects an invariant or expresses a domain transition. A plain function can coordinate a transaction without methods on every data type.
- Preserve convenience wrappers that supply public defaults. Remove private relays that merely forward unchanged arguments. Keep authorization, transaction coordination or translation where those operations actually occur. Avoid DTO and mapper pairs for identical private data.

### Errors, context and boundaries

- Return expected failures as errors and check them before consuming results. For wrapping and matching, follow [Go coding](go-coding.md).
- Keep cancellation and deadline errors distinguishable from other failures. For who logs an error and what to include, follow [Logging and traceability](logging.md).
- Validate external input and configuration at entry. Honor documented nil and zero-value contracts. Avoid repeated nil checks on internal values whose invariants are established. Do not silently replace invalid configuration with success.
- Pass context.Context as the first parameter to operations that need it and propagate it into blocking I/O. Keep request-specific contexts out of long-lived structs. For cancellation, deadlines and detached work, follow [Go concurrency and lifetime](go-concurrency.md).
- Keep handlers responsible for decoding, authorization context and response mapping. Put business rules where all relevant callers can use them.
- Keep transport representations separate when trust, field visibility or compatibility differs. Avoid exposing private fields or driver errors through public responses.

### Changing existing code

- To rename, move, extract or change a signature, follow [Go refactoring](go-refactoring.md).
- Treat generated files as outputs of their source and generator. Check generator versions and build constraints, update the source, and use the repository's generation workflow when regeneration is needed.
