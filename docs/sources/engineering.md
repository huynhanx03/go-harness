# Sources: general engineering

Where the rules in `skills/software-engineering/` outside the `go-*.md` files come from, and the scope each source gives them. Files are under `skills/software-engineering/references/` unless stated. Rules without a row are general judgement or older text that was checked and kept.

| Rule | File | Applies when | Source | Checked |
|---|---|---|---|---|
| Repository instructions win over every default | SKILL.md | Always. A shared skill is not the team's style guide | https://google.github.io/eng-practices/review/reviewer/looking-for.html | 2026-12-25 |
| In-memory accessor named after its value; a call that can block starts with a verb | naming.md | Go. The accessor rule does not cover database, cache or network calls | https://google.github.io/styleguide/go/decisions#getters | 2026-12-25 |
| Receiver is a one or two letter abbreviation of its type, the same in every method; not this or self | naming.md | Go only | https://go.dev/wiki/CodeReviewComments#receiver-names ; https://google.github.io/styleguide/go/decisions#receiver-names | 2026-12-26 |
| Name length follows the distance from declaration to use | naming.md | Go local variables | https://go.dev/wiki/CodeReviewComments#variable-names ; https://google.github.io/styleguide/go/decisions#variable-names | 2026-12-26 |
| Do not repeat the package or receiver noun | naming.md | Go exported names and methods | https://google.github.io/styleguide/go/decisions#repetition | 2026-12-26 |
| Initialisms in one case | naming.md | Go; generated protobuf code is exempt | https://go.dev/wiki/CodeReviewComments#initialisms | 2026-12-26 |
| ErrX for values, XError for types | naming.md | Go; unexported values use err | https://github.com/uber-go/guide/blob/master/style.md#error-naming | 2026-12-26 |
| self is required | naming.md | Python only | https://peps.python.org/pep-0008/ | 2026-12-25 |
| Interface named for its behavior | naming.md | Go. The source gives the -er convention; avoiding `I` and `Impl` follows from it and is not stated there | https://go.dev/doc/effective_go#interface-names | 2026-12-26 |
| `I` prefix on interfaces | naming.md | C# and .NET only | https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/names-of-classes-structs-and-interfaces | 2026-12-25 |
| Boolean schema field without the prefix | naming.md | New protobuf or JSON fields; a Google API convention, so existing fields win | https://google.aip.dev/140 | 2026-12-25 |
| Doc comment on every exported name | comments.md | Go, packages others import. The source asks for it everywhere; relaxing it inside an application is our choice | https://go.dev/doc/comment | 2026-12-25 |
| Removed: copy the loop variable | comments.md | Only modules below `go 1.22` need it | https://go.dev/doc/go1.22 | 2026-12-25 |
| Avoid a catch-all types or models package | file-organization.md | Go, as a default. Gitea (`models/`) and Mattermost (`server/public/model`) do have one | https://go.dev/blog/package-names | 2026-12-25 |
| Declaration order, methods grouped by receiver | file-organization.md | Go, readability only | https://github.com/uber-go/guide/blob/master/style.md#function-grouping-and-ordering | 2026-12-25 |
| Log an error once, where it is handled | logging.md | Default for services; the repository may log at every check | https://github.com/kubernetes/community/blob/master/contributors/devel/sig-instrumentation/logging.md | 2026-12-25 |
| Same | logging.md | Go | https://google.github.io/styleguide/go/best-practices#logging-errors | 2026-12-25 |
| Same | logging.md | Go | https://github.com/uber-go/guide/blob/master/style.md#handle-errors-once | 2026-12-25 |
| One completion event per unit of work, with identifying input recorded before validation; request ids of failed dependencies; rate-limit repeated errors | logging.md | Services and queue consumers | https://aws.amazon.com/builders-library/instrumenting-distributed-systems-for-operational-visibility/ | 2026-12-25 |
| Failure log carries the error and the ids; list of data never to log | logging.md | Application and security logs | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html | 2026-12-25 |
| Error text is useful and may hold sensitive data; severity of retries, exhausted retries and failures | logging.md | Any language; the severity section is marked as in development | https://opentelemetry.io/docs/specs/semconv/exceptions/exceptions-logs/ | 2026-12-25 |
| trace_id and span_id as field names | logging.md | Structured logs that are not OTLP | https://opentelemetry.io/docs/specs/otel/compatibility/logging_trace_context/ | 2026-12-25 |
| No ids in metric labels | logging.md | Metric labels only, not logs or traces | https://prometheus.io/docs/practices/naming/ | 2026-12-25 |
| A redacting String and LogValue do not cover json.Marshal, `%#v` or a nested struct in slog JSON | logging.md | Go; run on 1.23.0 | own test | 2026-12-26 |
| Row comparison is PostgreSQL syntax to check elsewhere; it may use only the equality columns | database-queries.md | Engines other than PostgreSQL | https://dev.mysql.com/doc/refman/8.4/en/row-constructor-optimization.html | 2026-12-25 |
| Equality columns, plus a range on the next column, limit a B-tree scan, so the portable cursor query states `created_at >=` on its own | database-queries.md | Composite B-tree index. Results of the three forms compared on SQLite; no PostgreSQL or MySQL server was used | https://www.postgresql.org/docs/current/indexes-multicolumn.html | 2026-12-26 |
| Same, range use | database-queries.md | MySQL | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/range-optimization.html | 2026-12-26 |
| An analyzing EXPLAIN runs the statement | database-queries.md | PostgreSQL; MySQL says the same | https://www.postgresql.org/docs/current/sql-explain.html | 2026-12-25 |
| A waiting schema change can block later queries; keep the lock wait short | database-queries.md | Tables under traffic; depends on engine | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-performance.html | 2026-12-25 |
| Lock level differs per statement; lock timeout | database-queries.md | PostgreSQL | https://www.postgresql.org/docs/current/sql-altertable.html | 2026-12-26 |
| Some engines commit each schema change on its own | database-queries.md | MySQL; not PostgreSQL | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/implicit-commit.html | 2026-12-25 |
| Page from the first version, opaque cursor, lower an oversized page size, empty cursor means the end | architecture.md | List operations of an API | https://google.aip.dev/158 | 2026-12-25 |
| Error tells the caller what to retry | architecture.md | gRPC | https://github.com/grpc/grpc/blob/master/doc/statuscodes.md | 2026-12-25 |
| No deadline by default; it can expire after the work succeeded | architecture.md | gRPC | https://grpc.io/docs/guides/deadlines/ | 2026-12-25 |
| Readers first, writers second | architecture.md | Any format shared by two versions | https://aws.amazon.com/builders-library/ensuring-rollback-safety-during-deployments/ | 2026-12-25 |
| JSON decoding rejects unknown fields and enum names | architecture.md | ProtoJSON, and any strict decoder | https://protobuf.dev/programming-guides/json/ | 2026-12-25 |
| Changed defaults and removed or renamed fields break clients | architecture.md | Published APIs | https://google.aip.dev/180 | 2026-12-25 |
| Idempotency key: atomic with the effect, parameters stored and compared, original result returned | architecture.md | Operations with side effects that clients retry | https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | 2026-12-25 |
| Same, and a documented lifetime for the key | architecture.md | APIs | https://google.aip.dev/155 | 2026-12-25 |
| Retry at one layer, jitter, limits on retries; cost of circuit breakers | architecture.md | Remote calls | https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ | 2026-12-25 |
| Same, and retry budgets, short queues | architecture.md | Remote calls under load | https://sre.google/sre-book/addressing-cascading-failures/ | 2026-12-25 |
| Retry where the full context is known | architecture.md | Remote calls | https://learn.microsoft.com/en-us/azure/architecture/patterns/retry | 2026-12-25 |
| Outbox relay may publish twice; consumer stores message ids under a unique key | architecture.md | Events from a local transaction | https://microservices.io/patterns/data/transactional-outbox.html ; https://microservices.io/patterns/communication-style/idempotent-consumer.html | 2026-12-25 |
| Separate refactoring from behavior change; small local cleanup may stay | shared-engineering.md | Reviewed changes | https://google.github.io/eng-practices/review/developer/small-cls.html | 2026-12-25 |
| Tool failure is a tool error the model can see | agent-tools.md | MCP 2026-07-28; the principle applies to any tool | https://modelcontextprotocol.io/specification/2026-07-28/server/tools | 2026-12-26 |
| Read-only annotations are hints | agent-tools.md | MCP | https://github.com/modelcontextprotocol/modelcontextprotocol/blob/main/schema/2026-07-28/schema.ts | 2026-12-26 |
| Few task-shaped tools, clear names, paging and filters, helpful errors, evaluation | agent-tools.md | Tools for language model agents | https://www.anthropic.com/engineering/writing-tools-for-agents | 2026-12-26 |
| Narrow tools instead of open ones, least privilege in the credential, act as the asking user, approval, authorization downstream | agent-tools.md | Agents with access to systems | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ | 2026-12-26 |
| Mark external content; test the access limits | agent-tools.md | Agents that read outside text | https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | 2026-12-26 |
| Do not combine outside text, private data and outbound actions freely | agent-tools.md | Agents acting without supervision | https://ai.meta.com/blog/practical-ai-agent-security/ | 2026-12-26 |
| A result states query, window, limit and shown out of total | agent-tools.md | Search and query tools; our own rule, from earlier research on investigation agents | none | 2026-12-26 |
