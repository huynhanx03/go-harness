# Distributed and asynchronous testing

Read this guide when behavior crosses service, database, broker, webhook, RPC, worker, long-running workflow, or independently deployed version boundaries.

## State the guarantee before selecting the environment

Write the promise as an observable result over a specific request, message, history, and failure point. Identify the system under test, each real or replaced dependency, the durable commit point, what the caller knows, and the recovery rule. A test proves only the conditions and boundaries it exercised.

Keep three questions distinct:

| Question | Typical evidence |
| --- | --- |
| Is the business rule or state transition correct? | Service/use-case test with an independent oracle |
| Do consumer and provider agree on the interaction? | Consumer and provider verification against the same contract or schema |
| Does delivery, persistence, deployment, or recovery work across the real boundary? | Integration or component test with the relevant dependency and configuration |

A contract is the observable request, response, event, command, reply, status, header, and meaning a consumer actually relies on. Keep it minimal but complete for the consumer's decision. Verify the consumer sends and handles that interaction and the provider satisfies it. A schema-only check, mock-only client test, or one provider response does not prove the two running systems are compatible.

Contracts do not prove the whole business workflow, real broker delivery, ordering, durability, transaction isolation, or exactly-once effects. Add those checks only where the behavior or risk requires them.

## Choose a layer that answers the question

1. Test pure event transformations and decision rules without starting infrastructure.
2. Test stateful handlers or workflows with named initial state, input sequence, output, and state after each meaningful transition.
3. Test message or RPC adapters against the public contract and serialization boundary.
4. Use an in-memory topology or workflow test harness for controlled routing, event time, timers, and orchestration. State which broker or server semantics it omits.
5. Start the real database, broker, schema registry, or RPC transport when its behavior—such as constraints, acknowledgements, redelivery, TLS, registration, or serialization—is part of the guarantee.
6. Keep a small number of component or end-to-end tests for wiring and critical journeys that smaller tests cannot observe.

Do not move every rule through the full service graph. Conversely, do not label a fully mocked test as evidence for a database, broker, RPC transport, or complete journey. A test can use a real database and a controlled payment stub, or a real service and a controlled downstream response; fidelity is chosen per boundary, not as an all-real/all-fake toggle.

## Cover message and workflow behavior by contract

Consider the cases that can change the promise:

- Duplicate, delayed, out-of-order, malformed, unsupported-version, or poison messages.
- Retry limits, backoff, dead-letter or quarantine behavior, acknowledgements, cancellation, replay, and idempotency.
- Event-time and processing-time boundaries, late arrivals, windows, and clock skew.
- Schema evolution while old producers, consumers, or long-running executions remain active.
- Partial success between a database write and publish/ack, including restart and recovery.
- Key distribution, partitioning, state restoration, or rebalance when those properties are required by the claim.

Do not mechanically add every item. Use the contract, architecture, known incidents, and failure impact to select cases; keep each selected sequence deterministic and its durable effects visible.

For database-plus-message processing, model crash points separately:

| Failure point | Required observation when the stated design promises it |
| --- | --- |
| Before the database transaction commits | No partial durable business effect or inbox marker; the unacknowledged message can be retried |
| After database commit but before broker acknowledgement | Redelivery is recognized and does not apply the business effect twice |
| Acknowledgement before durable business state | Detect whether a crash could lose the business result; do not call the workflow safe if it can |

For an outbox/inbox design, verify that business state and the corresponding outbox/inbox record share the promised atomic boundary. Then test dispatcher and consumer retries at their own boundaries. A fake can test error handling and sequencing; it cannot establish database durability or broker acknowledgement semantics.

Separate a known rejection before commit from an unknown outcome after a timeout or lost response. Under an unknown outcome, test the stable request/event identity, replay or reconciliation path, payload-conflict behavior, and durable state. Do not assume that a timeout means no effect occurred.

## Preserve compatibility across versions and histories

When a schema or interaction changes, identify which old and new versions may coexist during deployment or rollback. Verify the consumer's actual request/response or message expectations against the provider version being built and, when necessary, versions still in production. Generate or retain artifacts for the real versions; generating both sides from the same newest schema does not model a mixed-version rollout.

For long-running workflows, retain representative histories around changed branches: old commands, activity order, timers, signals, failures, retries, and open executions. Replay against new code when the workflow engine promises deterministic history compatibility. Keep fixtures stable and protect or anonymize production histories. A passing replay covers selected histories, not every execution or rollout topology.

Use provider state or an isolated fixture to make each contract interaction independent. Do not depend on another test's earlier request to create hidden state.

## Control data and environment risk

- Generated events must preserve the relationships needed to reach the behavior, such as matching join keys and meaningful event order. Schema-valid data is not automatically business-valid.
- Prefer curated, deterministic, isolated data for repeatable integration tests. If sanitized production-derived data is essential, control access, retention, volume, and side effects.
- Use a test broker or database with isolated topics, schemas, namespaces, and test-owned records. Clean up partially started environments and retain useful logs.
- Do not send ordinary test traffic to production or trigger real charges, emails, or external writes. A production smoke or resilience exercise requires an explicit operational design, owner, blast radius, and stop condition.
- Distinguish functional correctness from performance, load, stress, recovery-time, and scaling claims. Those need a defined workload, SLO or threshold, representative distribution, comparable environment, and side-effect controls.

Wait for an output record, durable state, completion signal, or contract-defined condition. A bounded timeout is a hang guard; fixed sleeps do not prove processing completed.

## Report the evidence boundary

For each result, state the SUT, contract/version, dependencies run for real, dependencies replaced, initial state, sequence or failure point, durable oracle, command, and result. Separate test failures, environment failures, open business contracts, and untested guarantees. Never infer broker semantics from a topology driver, database rollback from a mocked call, production safety from one E2E journey, or exactly-once behavior from one successful delivery.
