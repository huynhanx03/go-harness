# Case selection and expected results

Use this guide when inputs, rules or states are too many to list from memory, when a generated or snapshot test is on the table, or when it is unclear what the right answer is.

## Start from a promise that can fail

State the behavior as an outcome a caller can observe:

> Given [state and role], when [action], then [result and required effects], and not [forbidden effects].

Take it from the specification, the API contract, or behavior callers already rely on. Use the implementation to find risks, not to decide what is right. If sources disagree, report the conflict instead of encoding a guess.

For each promise, name a realistic defect: `<=` becomes `<`, the tenant filter is dropped, a retry charges twice, a stale response replaces newer data, a failed insert leaves the debit. A test earns its place when it would catch one.

## Find candidate cases

Include a dimension only when it can change the outcome.

| Dimension | Ask |
| --- | --- |
| Inputs | Which classes follow different rules: valid, invalid, missing, empty, zero, malformed, unsupported? |
| Boundaries | What happens just below, at and just above each limit? Are values rounded, trimmed or converted? |
| Rules | Which conditions combine, which combinations are impossible, and which takes precedence? |
| State | Which transitions are allowed or forbidden? Does repeating or reordering an action change the result? |
| Identity | Anonymous, wrong role, wrong owner, wrong tenant, expired or revoked? |
| Effects | What must change, and what must stay unchanged after a denial or failure? |
| Failure | Which errors, timeouts, partial results or cancellations have a promised outcome? |
| Time and concurrency | Can clock limits, parallel requests, duplicates or reordering break correctness? |
| History | Which past defects, incidents or migrations raise the risk here? |

## Pick a method for the shape of the behavior

| Shape | Method | Rule of use |
| --- | --- | --- |
| Many values that should behave alike | Equivalence classes | One representative per class whose behavior differs |
| Ranges, lengths, dates, limits | Boundary values | The limit itself and its nearest neighbors |
| Several conditions decide the outcome | Decision table | List every feasible row for a small rule set; merge rows only when a condition cannot matter |
| Lifecycle or protocol | State transitions | Valid and invalid transitions, guards, and sequences whose order matters |
| Long command histories | Model-based | Compare against a small independent model; keep shrunk failures as regressions |
| Many configuration factors | Pairwise | Cover every feasible pair, add the risky three-way cases by hand, and say what is left out |
| A rule that holds for all values | Property-based | Generate valid values directly; an invariant such as round-trip, ordering or conservation |
| Parsers and hostile input | Fuzzing | Define what counts as a failure. Replaying saved seeds is a regression test, not a fuzzing run |
| A second trusted implementation exists | Differential | Compare with an independent version, never with a copy of the same algorithm |
| Exact output is the contract | Golden or snapshot | Keep it narrow and deterministic, and review every diff |

- Enumerate a small finite domain instead of sampling it.
- If a generator discards most of its candidates, build valid values directly. Check that the property cannot pass on an empty set.
- A changed or missing golden file fails the normal run. Update it in a separate, reviewed step; CI never writes its own expected output.
- Keep "does not crash on any input" separate from "returns the right answer for valid input".

## Choose the level by what it can prove

| Level | Proves | Does not prove |
| --- | --- | --- |
| Function | An algorithm, limit or invariant | Wiring, stored data, permissions enforced elsewhere |
| Service or use case | Rules, state changes, forbidden effects | SQL, constraints, or a remote service replaced by a fake |
| Component | Rendering, interaction, validation | Real layout, backend permissions |
| Integration | Behavior at a real database, router, queue or adapter | Whole journeys, production configuration |
| Contract | Consumer and provider agree on messages | Business correctness |
| End to end | One journey with the parts it names | Exhaustive validation, other browsers, other failures |

When two levels could both prove the promise, weigh speed, upkeep, resources, reliability and closeness to production. Do not repeat the same assertion at every level, and do not repeat a rejection test at each layer that trusts the same validated value.

## Get the expected result from somewhere else

- Never compute the expected value with production code or a copy of its logic. Write the literal.
- Check every effect needed to tell success from partial success. For a transfer, a nil error is not enough when balances and ledger must agree.
- For a rule that rejects, also show that valid input passes with its value intact. Otherwise code that rejects everything passes.
- Use distinct, non-default values so a dropped or swapped field shows up.
- Use the narrowest assertion that proves the contract. Compare a whole record only when its complete shape is promised.
- A custom matcher, fake, generator or checker is software too. Try it on a good input, a bad input and a near miss.

Before keeping a test, imagine the behavior removed. If the test would still pass, fix the assertion or delete the test.

## Keep tests readable

- Use a table when rows share setup, action and assertion. Flags that switch branches inside the table body mean the rows are different tests.
- Apart from the loop over a table, keep branches, loops and calculations out of test bodies; a test with logic needs its own test.
- Show the fields that decide the outcome at the call site. A default hidden in a shared fixture must not be what makes the case pass.
- Prefer a little repetition to a chain of helpers the reader has to open.
- Make the failure message show the input, the actual value and the expected value.
