# Go design

### Versions and idioms

- Inspect go.mod, go.work, build tags, CI and the selected compiler. A toolchain preference, module language version and minimum supported deployment can differ. Check API availability on the oldest supported runner. Report conflicting evidence before changing versions.
- Range variables declared with := have per-iteration bindings under Go 1.22 language semantics. Assignment to an existing variable still shares it. Check declaration and module semantics before adding or removing capture code.
- Use gofmt and project lint checks. Prefer standard facilities when their semantics fit. Check nil versus empty, ordering, aliasing and wire compatibility when replacing loops or encoders.
- Go 1.18 adds generics and fuzzing. Go 1.19 adds typed atomics. Go 1.20 adds errors.Join and cancellation causes. Go 1.21 adds slices, maps, cmp and log/slog. Go 1.22 adds ServeMux method and wildcard patterns. Go 1.23 adds range over iterator functions. Go 1.24 adds testing.B.Loop and testing.T.Context. Go 1.25 adds WaitGroup.Go and testing/synctest. Go 1.26 adds errors.AsType. Go 1.27 supports generic methods. Adopt features when they clarify the operation and the supported version permits them.
- Prefer concrete types and ordinary loops for simple work. Use type parameters for a shared algorithm across types, and interfaces for behavior. Prefer an ordinary function when a generic method gains nothing from the receiver. Respect iterator early stop. Keep wire compatibility in mind when migrating JSON encoders.
- Use slices and maps helpers with their documented semantics. Clone is shallow. Keep the returned slice from deletion and account for aliases. Sort keys when output order matters. Use typed atomics for independent values and a mutex for coupled invariants.

### Packages, APIs and construction

- Name packages for coherent responsibilities. Split files within a package before adding packages just to expose private steps. Avoid unrelated utils packages.
- Return concrete types when callers benefit from their methods. Define narrow interfaces at the consumer when substitution or a protocol warrants them. Check pointer method sets and typed nils inside interfaces. Preserve published interfaces when evolving APIs.
- Prefer named fields for composition. Embed when promoted methods belong to the public contract. Make zero values useful where practical. Use a constructor for invariants, acquisition or required defaults. Plain data can use a literal.
- Use functional options for genuinely optional, independently evolving settings. Validate combinations and define precedence. A config struct fits when callers need to inspect or validate settings together. Avoid factories or builders that only copy fields.
- Use short names in small scopes and meaningful exported names. Avoid Get prefixes for ordinary accessors. Document units, ownership and surprising constraints. Explain why a workaround exists. Keep cohesive operations together and account for defer running when the containing function returns.
- Preserve convenience wrappers that supply public defaults. Remove private relays that merely forward unchanged arguments. Keep authorization, transaction coordination or translation where those operations actually occur. Avoid DTO and mapper pairs for identical private data.

### Errors, context and boundaries

- Return expected failures as errors. Check errors before consuming results. Add operation context where it helps diagnosis. Use %w when callers may inspect the cause, and errors.Is or errors.As for matching. Use errors.AsType on supported versions when the target is an error type.
- Decide whether a backend cause is public API. Translate private errors to stable domain errors when required. Preserve cancellation and deadline distinctions. Log terminal failures at the responsible boundary with sensitive values removed. Distinct attempt metrics can still be useful.
- Validate external input and configuration at entry. Honor documented nil and zero-value contracts. Avoid repeated nil checks on internal values whose invariants are established. Do not silently replace invalid configuration with success.
- Pass context.Context as the first parameter to operations that need it. Propagate the caller context into blocking I/O. Cancel derived contexts and release timers. Keep request-specific contexts out of long-lived structs. Independent shutdown may need a fresh bounded context.
- Keep transport representations separate when trust, field visibility or compatibility differs. Test omitted, null and empty fields where relevant. Avoid exposing private fields or driver errors through public responses.

## Module and dependency boundaries

- A package is an import and visibility boundary. A module versions a group of packages. A workspace can combine local modules for development. Check that the module builds independently when it is published independently.
- Check go.mod requirements and the selected build list. go.sum verifies downloaded content and may include versions not selected for this build. Review dependency changes and their transitive impact.
- Keep local replace directives and workspace assumptions out of release contracts unless explicitly intended. Check major-version import paths when changing public modules.
- Avoid import cycles by identifying the actual consumer of a behavior. Move the small contract to the owner that needs it. Avoid a shared package that imports back into its consumers.
- Keep package APIs narrow. Use internal when import restrictions are useful. Split components when ownership or release boundaries justify the coordination cost.

## Values and state

- Use structs for coherent data. Put behavior where it protects an invariant or expresses a domain transition. A plain function can coordinate a transaction without methods on every data type.
- Understand pointer and value receivers, addressability and copying. Copying a slice or map does not copy its backing data. Avoid returning mutable aliases when callers must not modify internal state.
- Check nil versus empty slices and maps at serialization boundaries. A nil interface containing a typed nil pointer is non-nil. Define the zero-value contract deliberately.
- Check integer overflow and conversion ranges at input boundaries. Use integer minor units or the project's decimal representation for money when exact arithmetic is required. Avoid comparing calculated floating-point values for exact equality without a justified contract.
- Distinguish byte offsets from rune positions in UTF-8 strings. Use strings for immutable text and byte slices for mutable buffers. Check ownership before reusing a buffer returned to a caller.

## Refactoring safely

- Capture the caller-visible behavior before changing structure. Preserve side-effect order, error identity, cleanup timing and wire shape. Run existing tests first when practical.
- Extract one policy at a time. Compare success, error and partial-failure paths after each change. Keep independent rules separate when a shared helper would need unrelated mode flags.
- Construct dependencies at startup. Keep a function parameter for a genuinely variable policy when a full interface would add little value. Avoid package globals for mutable dependencies.

### Modernization and generated code

- Prefer a supported standard library API when it preserves behavior. Check version requirements, nil handling, ordering, error semantics and wire output before replacing an implementation.
- Scope modernization to the requested change. Record a deferred migration only when it has a concrete reason and a useful follow-up.
- Treat generated files as outputs of their source and generator. Check generator versions and build constraints, update the source, and use the repository's generation workflow when regeneration is needed.
- For library API changes, check downstream callers, interface satisfaction and compatibility across supported build tags. A successful build of one package covers only that configuration.
