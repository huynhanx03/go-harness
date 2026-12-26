# Distributed and asynchronous testing

Use this guide when behavior crosses services, a database plus a broker, webhooks, workers, long-running workflows, or versions deployed at different times.

## State the guarantee first

Write the promise for one message or request: who sends it, where it becomes durable, what the caller knows, and what happens after a crash. Then pick evidence for that question.

| Question | Evidence |
| --- | --- |
| Is the rule right? | A test at the service or use case, no infrastructure |
| Do both sides agree on the message? | Consumer and provider checked against the same contract |
| Does delivery, storage or recovery work? | A test with the real broker, database or transport |

Fidelity is chosen per boundary. A test can use a real database and a stubbed payment service. An emulator or in-memory broker leaves out some delivery rules: check its list of limitations before using it as evidence for one of them.

## Contracts between services

- A contract holds what the consumer relies on: request, response fields, status, headers, meaning. Nothing more.
- Check that the consumer sends and handles the message, and that the provider really produces it. A schema check alone, or a test against a mock alone, proves neither side's behavior.
- Cover what a rejection looks like once. Leave each validation rule to the provider's own tests, or the contract breaks whenever a rule is loosened.
- A contract test does not show that data was stored or a side effect happened.
- Set up provider data for each interaction. Never rely on an earlier test's request.

## Messages and jobs

Pick the cases that can change the promise: duplicate, late, out of order, malformed, unsupported version, a message that always fails, retries used up, cancellation, partial processing.

For a handler that writes to a database and acknowledges a message, test each crash point that the design claims to survive:

| Crash | Expected when the design promises it |
| --- | --- |
| Before the commit | Nothing stored; the message is delivered again |
| After the commit, before the acknowledgement | The second delivery changes nothing |
| Acknowledged before the commit | The result can be lost. Report it; do not call the design safe |

- One successful delivery is not evidence of exactly-once processing. At-least-once delivery may repeat a message at any time.
- A timeout does not mean that nothing happened. Test the promised way to find out: a stable id, a replay, or a reconciliation.
- When reads lag behind writes, assert the final state with a deadline, and assert the stale read only if it is part of the promise.

## Versions that run side by side

- List which old and new versions can meet during a rollout or a rollback. Test against the versions deployed now, not two copies built from the newest schema.
- Give the old reader an unknown field, a missing field and a new enum value.
- For interfaces defined by a schema, such as Protocol Buffers, compare the changed schema with the released one in CI using a breaking-change checker. It catches reused field numbers and changed types. It does not catch a changed meaning, which still needs a behavior test.

## Long-running workflows

- Test timers, signals, failures and retries in the engine's test environment. It controls the clock, so never wait for real time. Replace the steps that call outside services; some environments run the real step unless you do.
- When workflow code changes while executions are open, replay recorded histories against the new code. Include histories that stopped before and after the changed step.
- Replay shows that the code still issues the same steps in the same order. Engines commonly do not compare step inputs or timer lengths. Check what yours compares, and assert those values in an ordinary workflow test.
- A passing replay covers only the histories you replayed. Remove personal data from saved production histories.

## Data and environment

- Generated events need matching keys and a sensible order. Data that fits the schema can still be impossible in the business.
- Use isolated topics, schemas and namespaces, and clean up after a partial start.
- Send no test traffic that charges, emails or writes to real systems.

Report which dependencies were real, which were replaced, and the crash point or sequence you exercised.
