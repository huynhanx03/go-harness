# Implementation quality and self-review

Use this before handing back a code change. Scale the checks to the behavior and risk that changed.

## Before editing

- Define observable success and failure. For a bug, reproduce it when practical. For a refactor, note the behavior and side-effect order that must stay.
- Check the working tree and preserve unrelated changes.

## Verify the diff

1. Run the repository's formatter, static checks and tests, starting with the owning package and widening when a shared contract changed. Separate failures that existed before from new ones.
2. Read the actual diff after formatting, against the request and the callers. Every changed file must serve the request. Check deleted behavior, changed defaults, error identity, public signatures, access control and resource lifetime.
3. Trace success, empty input, failure and partial completion. For external work, add cancellation, timeout and repeated calls. For shared state, check that the whole invariant is protected and that every operation uses the same transaction.
4. For a serialized or public shape, check missing, null, empty and zero values, existing consumers, and that no internal field leaks. For untrusted input, check validation, authorization, bound query parameters, output encoding for the target context, and that errors carry no secret.
5. Exercise a test that fails for the original bug or for a plausible wrong implementation. Use real adapters for claims about databases and protocols.
6. For a performance claim, compare equal workloads with a baseline. A code change alone proves nothing.
7. Fix what this change caused and rerun the affected checks. Stop when the requested behavior is covered and no material finding in scope remains.

## Proportionate checks

- **Validation:** valid input, invalid input and the boundary. Rejected input causes no write.
- **Retry:** transient failure, exhausted budget, cancellation and unknown write outcome. Count attempts and durable effects.
- **Field rename:** serialized output and existing consumers. Keep the wire name unless migration is in scope.
- **Cleanup:** partial startup and failed finalization. Acquired resources are released and errors stay visible.

## Hand off evidence

- Summarize the changed behavior, the consequential decisions, compatibility effects and operational risk.
- Report the commands run and their results. State skipped checks, unavailable services and what remains uncertain. A passing unit test does not prove integration behavior.
- For a review, give each finding a location, a concrete consequence and a way to reproduce it. Mark optional style preferences as optional. Do not add findings to fill a list.
- When a review answer explains a lasting constraint, put it next to the code, not only in the discussion.
