# Go integration boundaries

Read the section matching the actual stack. Follow the project's pinned versions, generated code workflow and existing contracts.

## RPC and schemas

- For gRPC, propagate deadlines and cancellation through clients and stream handlers. gRPC sets no deadline by default, so set one wherever a call chain starts, such as a consumer, a scheduled job or a command. Close or terminate streams according to the protocol. Bound message sizes and authorize each operation.
- Translate domain failures into appropriate status codes. Preserve cancellation and deadline outcomes. Avoid returning internal error text. Verify code and retry semantics from the client perspective.
- A gRPC handler that returns an error from a downstream gRPC call, even wrapped with %w, sends that call's status code to its own caller. Choose the code on purpose. A downstream InvalidArgument usually means this service built a bad request, so Internal fits better.
- Create new gRPC clients with grpc.NewClient (1.63 or later) and let calls report connection errors instead of blocking at startup. Do not migrate existing Dial calls in passing: the default name resolver changes from passthrough to dns.
- Preserve protobuf field numbers and existing wire meaning. Reserve removed field numbers and names. Check generated code and compatibility with older clients before changing a schema.
- Regenerate stubs through the project workflow. Use an in-memory transport such as bufconn when the behavior depends on serialization or interceptors.

## GraphQL

- Preserve schema nullability and account for error propagation through non-null fields. Bound pagination and query complexity according to the service's workload.
- Batch repeated data access where needed. Scope loaders and caches to the request and authorization context. Preserve result ordering and missing-key behavior in batch functions.
- Keep authorization at the resource or field boundary. Apply the same policy to nested resolvers and subscriptions. Stop subscription workers when clients disconnect.
- Keep generated files reproducible. Verify schema changes against generated types and client contracts.

## Command line programs

- Keep machine output on stdout and diagnostics on stderr. Return errors from command handlers; let the process entry point select the exit status after cleanup.
- Define configuration precedence and validate the resolved configuration once before starting work. Distinguish an absent optional file from a malformed or explicitly requested missing file.
- For Cobra and Viper, bind flags before the first value is read; a binding takes effect when the value is accessed. Verify explicit flags, environment variables, file values and defaults using isolated instances where practical. Validate arguments separately from shell completion suggestions.
- For configuration reloads, decode and validate a new snapshot before publishing it. Synchronize publication and reads. Keep the last valid snapshot on failure and define which settings can change live.
