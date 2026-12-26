# Backend testing

Use this guide for API, RPC, service, database, transaction, idempotency and external-service behavior. The security guide covers permissions and tenants. The distributed guide covers behavior that crosses services, brokers or workflows.

## Say what each boundary can prove

An HTTP or RPC response does not prove a business rule. A fake service does not prove a database constraint. A mocked repository does not prove SQL, isolation or rollback. State which boundary a test includes and which claims it leaves open.

## API and RPC

Take cases from the route, schema and documented behavior; do not invent status codes, fields or errors to fill a matrix.

- A valid request, with the response fields and the effect callers depend on.
- Input that is missing, malformed or at a limit. Separate absent, empty, zero and null when the contract does.
- Each distinct failure outcome the endpoint promises: denied, not found, conflict, rate limited, dependency down.
- For every rejection, that nothing was written, published or charged.

A client library may report a 4xx or 5xx as a normal response rather than an error, so check the status as well as the error value.

For RPC, a direct handler call covers mapping. A generated client against an in-process server also covers serialization, registration, interceptors, metadata, deadlines and status codes. Neither covers TLS, DNS, load balancing or proxies. Assert status codes and structured details; assert message text only when it is contractual.

## Database and transactions

- Use the real engine and the real migrations when the claim involves SQL, constraints, locks, isolation or transactions. Pin the version production runs, not a floating tag. A different engine or an in-memory substitute does not prove these.
- Give each test its own schema, database or rows. Never truncate tables another test may be using.
- For a transaction, name what must change together. Fail one step through a dependency the code already takes, then read the stored result through a fresh connection. A mock that says rollback was called is not proof.
- To test contention, use separate connections and make them overlap on purpose.

Keep four outcomes apart: rejected before commit (nothing stored), rolled back (read back and unchanged), commit result unknown (the caller lost the reply), and partial success across systems (one is authoritative, the rest catch up).

## Replacing external services

Order of preference: the real dependency when it is fast and deterministic enough; a fake whose behavior is checked against the real one; a stub that returns a fixed answer.

- Know what the double can return, and which claims about the real service stay unproven.
- Run one small contract suite against both the fake and the real adapter where you can. If the real one runs only in a separate lane, say when that lane did not run.
- Assert calls only on operations that change something outside, such as a write, publish, charge or email. Check the arguments, and check for zero calls when it must not happen. For reads, assert what the code did with the answer. Counting reads is justified only when the count is the promise, as with a cache.
- Needing many stubs for one test usually means the test enters too low or the code does too much.

## Idempotency and retries

Test the recovery that the contract or the code already promises:

- The same key and payload twice leaves one stored result, and the reply follows the documented rule.
- The same key with a different payload follows the documented conflict rule.
- If concurrent duplicates are covered by the promise, only the allowed number of results is stored.
- If retry after a lost reply is promised, it ends in one correct result.

If no recovery is promised, one test that the error is returned and nothing else is written is enough. Report the missing recovery as a gap; do not add it to the production code as part of a test task. For money and other effects that cannot be undone, raise the gap as a decision someone must make.

When business data and an outbox record are written together, test that both commit or neither does. Test the dispatcher and the consumer separately.
