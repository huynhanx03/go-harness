# Implementation quality and self-review

Use this before handing back a code change. Scale the checks to the changed behavior and risk. The goal is a reviewable diff with evidence for its important claims.

## Before editing

- Identify the requested outcome and the callers affected. Inspect repository instructions, existing conventions, tests and build commands. Check the working tree and preserve unrelated changes.
- Define observable success and failure cases. For a bug, reproduce it when practical. For a refactor, identify behavior and side-effect order that must stay stable.
- Trace ownership of validation, authorization, persistence and logging. Identify external contracts, trust boundaries and failure recovery. Resolve consequential unknowns from evidence or ask the user.

## While implementing

- Keep each changed file tied to the request. Remove imports and private code made unused by the change. Avoid unrelated renaming, formatting and speculative features.
- Follow the existing architecture. Before adding a layer, dependency or configuration option, identify the concrete problem it solves and its owner. Preserve public defaults and compatibility.
- Check input validation and authorization at the boundary that has enough information. Use parameterized database operations and safe output encoding for the target context. Avoid leaking secrets in errors, logs or responses.
- Trace success, empty input, failure and partial completion where applicable. Check cancellation, resource release, timeouts and retry safety for external work. A timeout can leave a write outcome unknown.
- Check state transitions under concurrent access. Protect the full invariant. Confirm transaction operations use the same transaction and check commit errors. Cover cleanup on early returns.
- Review serialization and API changes for missing, null, empty and zero values. Check existing consumers and migration needs. Keep internal fields out of public responses.
- Use structured logs at operational boundaries. Confirm event severity, correlation and redaction. Avoid duplicate terminal errors. See the bundled logging guidance for details.

## Verify the diff

1. Run the repository's relevant formatter, static checks and tests. Start with the owning package and expand when shared contracts change. Inspect failures and distinguish existing failures from new ones.
2. Review the diff against the request and callers. Check deleted behavior, changed defaults, error identity, public signatures, access control and resource lifetime. Read the actual diff after formatting.
3. Exercise a test that would fail for the original bug or a plausible incorrect implementation. Include relevant boundary and failure cases. Use real adapters for claims about database or protocol behavior.
4. For shared state, test coordinated interleavings and run race checks where supported. For external calls, cover timeout, cancellation, malformed data and safe retry when relevant.
5. For performance claims, compare equivalent workloads with a baseline. Record limitations. Avoid claiming improvement from a code change alone.
6. Fix issues caused by the change and rerun affected checks. Stop when the requested behavior is covered and no material in-scope finding remains.

## Hand off evidence

- Summarize the behavior changed and the main files. Explain consequential decisions, compatibility effects and operational risks.
- Report commands actually run and their outcomes. State skipped checks, unavailable services and remaining uncertainty. A passing unit test cannot establish untested integration behavior.
- Keep review findings separate from optional style suggestions. Give a location, concrete consequence and a way to reproduce or verify each finding. Avoid adding findings solely to fill a checklist.

## Examples of proportionate checks

- A validation change needs valid and invalid inputs plus the relevant boundary. Check that rejected input causes no writes.
- A retry change needs a transient failure, exhausted budget, cancellation and an unknown write outcome. Verify the number of attempts and durable effects when the contract requires them.
- A field rename needs a check of serialized output and existing consumers. Preserve the wire name unless migration is in scope.
- A cleanup change needs partial startup failure and finalization failure. Verify previously acquired resources are released and errors remain observable.
