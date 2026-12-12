---
name: systematic-debugging
description: Use when a user reports a bug, failing check, performance regression, or other unexpected technical behavior.
---

Find the cause before changing code. Use evidence to separate the failing layer from the visible symptom.

## Investigate

1. Read the complete error or report, repository instructions, relevant recent diff, and any previous attempts.
2. Reproduce the issue with the user's steps or a focused diagnostic. Record the observed result and the expected result. If it cannot be reproduced, gather the missing environment, input, or timing evidence instead of guessing.
3. Trace the value or state through the owning layers until the first incorrect transition is identified. Compare with a working path and check configuration or platform differences where relevant.
4. State one testable root-cause hypothesis and the evidence that would confirm or reject it. Use the smallest safe diagnostic that can distinguish the two.

For multi-service or asynchronous failures, inspect each boundary: what enters, what leaves, and what state or configuration crosses it. Redact secrets and avoid broad logging that exposes user data.

For asynchronous behavior, wait for an observable condition with a bounded deadline and report a timeout when it does not occur. Use a fixed delay only when elapsed time itself is the behavior under investigation.

## Fix and verify

- Fix the cause at its source. Change one cause at a time and keep unrelated cleanup out of the patch.
- Add or update a meaningful regression scenario through the highest layer that owns the behavior when tests are in scope and project rules support it.
- Run the focused reproduction or agreed checks after the fix. Read the output and confirm the original symptom is gone; report any unverified regression risk.
- If evidence rejects the hypothesis, discard it and form a new one. Do not stack speculative fixes.
- If the cause is outside the available code or evidence, explain the boundary and name the smallest next observation needed.

Use `execute-plan` when the confirmed fix spans a planned sequence. Use `verify-work` before making a completion claim. Apply these steps directly when either skill is unavailable.
