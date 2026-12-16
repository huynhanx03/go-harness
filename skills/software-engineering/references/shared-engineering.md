# Shared engineering

### Establish the contract

1. Identify whether the request is implementation, design, review or explanation. Read applicable repository instructions, the owning code, real callers, tests, manifests and build settings. Preserve unrelated work. Reviews and plans leave files unchanged.
2. Trace a successful operation and consequential failure paths. Identify inputs, outputs, side effects, compatibility, trust boundaries, mutable state and resource ownership. Distinguish absent, empty, pending and failed values when the contract distinguishes them.
3. State assumptions that could change correctness. Inspect available evidence before asking about a consequential unknown. Keep the requested scope and verify the result at the boundary that owns the behavior.

### Design for comprehension

- Keep related decisions together. Extract a function when its name explains a policy, hides a difficult detail or gives a resource its own lifetime. Inline a private forwarding helper when it adds no meaning. Preserve public wrappers that provide defaults or compatibility.
- Choose names from the domain and scope. Document units, invariants, ownership, public promises and surprising constraints. Remove comments that repeat syntax or describe obsolete behavior. Document operational recovery where it matters.
- Share knowledge that must change together. Similar expressions can belong to independent policies. Wait for evidence of shared evolution before introducing a common abstraction. Extracting a function and inlining one are both useful when they improve the next reader's understanding.
- Introduce interfaces, factories, options and dependency injection for actual substitution, invariants, lifecycle or public compatibility. Prefer direct construction and ordinary values when sufficient. Avoid one interface per type, pass-through services, speculative configuration, generic utility collections and layers without decisions.
- Group code by responsibility and reasons to change. Split files before splitting packages solely for size. Keep business policy independent of external formats when their meanings or change cycles differ. Translate at trust and integration boundaries when needed. A DTO earns its place through a distinct contract or field visibility.
- Use composition to express ownership. Check inheritance or embedding for unintended public behavior. Prefer a concrete implementation until a real consumer needs a behavioral contract. Avoid forwarding every operation through an otherwise empty layer.
- Apply SOLID, DRY, domain models and architectural patterns to the problem they solve. A bounded context can have its own meaning for a shared term. Map genuinely different meanings explicitly. Choose a simple module when separate deployment, ownership or change does not justify more boundaries.
- Use the target language's type, error and lifetime mechanisms. Follow project conventions and supported versions. For example, Python context managers, C++ RAII, Rust Result and ownership, and TypeScript discriminated unions express different contracts. Preserve valid empty outcomes and expected errors. Check each side of a mixed-language wire contract independently.

### Failures and production behavior

- Validate untrusted input and configuration at entry. Keep internal invariants explicit. Recheck when state can change concurrently or a public zero value is supported. Avoid redundant defensive branches that turn invalid state into apparent success.
- Preserve actionable failure information without exposing secrets or private implementation details. Report a terminal failure at its responsible boundary. Record distinct attempts when useful and correlate them. Avoid repeated logging of the same returned error.
- Name who acquires, borrows, transfers and releases each resource. Release acquired resources on all exits, unwind partial startup in reverse order, and handle finalization failures that affect success. A borrowed resource stays with its owner.
- Define cancellation, deadlines, partial completion and recovery for external work. Retry only operations safe to replay or protected by a documented idempotency contract. Bound attempts and elapsed time. Treat an unknown write outcome explicitly.
- Start sequentially. Add concurrency for a real latency, throughput or streaming requirement. Bound active work and queues. Define overload behavior, synchronization, cancellation and completion. Ensure shutdown can stop accepting work, drain in-flight operations and release dependencies.
- Keep trust boundaries explicit. Restrict forwarded credentials and fields, bound untrusted input and response sizes, and avoid logging secrets. Review authorization and failure paths when changing external access.
- Measure performance on representative inputs. Establish correctness and a baseline before optimizing. Use profiles for resource consumption and traces for waiting. Preserve semantics when changing allocation, caching or pooling. Bound resources required by the contract even before tuning.

### Verify and review

- Test observable behavior at the owning boundary. Include a meaningful failure or edge case. Use fakes for policy and real adapters for claims about database atomicity, external protocols or runtime behavior. Check interactions when order or count is itself contractual.
- Follow repository checks and report commands and results. Distinguish verified facts from assumptions and unavailable checks. In review, give the location, consequence and a realistic reproduction or check. Label conditional risks and optional style preferences. Avoid manufacturing findings.
- Stop after the requested behavior and relevant risks are covered. Keep changes focused and preserve unrelated conventions.

## Review common overengineering

- When generated code adds an interface, ask which consumer needs substitution. If a single concrete value suffices, pass it directly. Preserve an existing public interface when compatibility requires it.
- When a constructor, factory, builder or option only copies fields, use a value or config. Keep construction that validates invariants, acquires resources or selects a real implementation. Check cleanup if construction fails halfway.
- When a function is split into many single-use helpers, trace ordering and cleanup. Inline helpers that obscure the operation. Extract a named policy or separate lifetime when that reduces the reader's working set.
- When a service, repository, DTO or mapper only forwards data, identify the independent policy or external contract it protects. Collapse private pass-through layers when safe. Keep boundaries that prevent sensitive fields leaking or isolate a changing schema.
- When similar code is merged, check whether the same rule owns both copies. Keep independent policies separate if a shared helper needs flags for unrelated cases. Avoid generic utility packages and reflection for a single typed conversion.
- When every branch has a defensive check, identify the trust boundary and valid zero state. Remove redundant private checks only when invariants hold. Preserve checks for races, externally supplied input and documented nil receivers.
- When code adds retries, goroutines, caches or pools, demand a concrete contract or measured need. Trace cancellation, ownership and failure recovery. Check bounded memory and whether reused objects can escape to callers.
- When tests mock every collaborator, test the observable outcome with real lightweight components or a small fake. Retain interaction assertions for contractual order or counts. Use a real adapter to establish database behavior.
- When error handling wraps or logs at every return, retain useful operation context and one responsible terminal report. Preserve errors callers match. Avoid comments and documents that duplicate obvious implementation details.

## Apply design principles to the actual change

- Small functions help when a name removes a difficult detail from the reader's view. A chain of trivial helpers can hide ordering and resource lifetime. Trace the operation from entry to completion before deciding.
- DRY protects shared knowledge. Two identical formulas may represent different policies. Merge when changes must remain synchronized and tests can express the common contract.
- Substitution requires callers to retain their guarantees. A replacement that changes error behavior, ownership or ordering needs a contract change even when its type matches.
- Architecture boundaries can protect business rules from transport and storage changes. Introduce adapters when the formats, trust levels or release cycles differ. A simple application can keep a use case and its persistence coordination together.
- A test seam should enable a meaningful observation. Prefer real inexpensive collaborators and small fakes. Avoid tests that mirror private call sequences. Verify external behavior with the real integration when needed.
- During refactoring, preserve observable side-effect order, public defaults and failure behavior. Establish baseline tests, change one coherent part and verify again. Remove only dead code created by the change unless cleanup was requested.
- Inspect generated code for invented requirements, unrelated formatting, speculative configuration and hidden failure paths. Derive expected outcomes independently from the requirement. A passing generated test can encode the same misunderstanding as the implementation.
- When a request is ambiguous, inspect local evidence first. Ask about choices that materially affect safety, compatibility or scope. Keep a short goal with observable checks for multi-step work.
