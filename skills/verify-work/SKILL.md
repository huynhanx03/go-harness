---
name: verify-work
description: Use when the user asks for a review or verification, or before claiming a substantial implementation is complete.
---

Check the change against its agreed behavior and plan, then report only what the evidence supports.

## Load the right evidence

- Read repository instructions, the user's scope, the relevant spec, design, plan, active change status, and current diff.
- Identify what changed and which requirements, acceptance scenarios, and tasks apply. Inspect the owning code paths and existing behavior; do not infer correctness from task checkboxes alone.
- Preserve an explicit review-only request. Do not edit code, artifacts, task status, or workflow state unless the user asks for fixes.

## Review completeness, correctness, and coherence

- **Completeness:** Check applicable planned tasks and required deliverables. Respect native workflow status and schema-defined optional or skipped artifacts.
- **Correctness:** Trace each applicable requirement and acceptance scenario to implementation and meaningful verification evidence.
- **Coherence:** Check implementation against the design, repository patterns, compatibility constraints, and adjacent behavior.
- Inspect the diff for defects that acceptance scenarios may miss, including failure recovery, permissions, data integrity, concurrency, accessibility, or performance when relevant.
- For a removal or rename, verify both sides of the contract: retired behavior no longer occurs where it was removed, the renamed behavior works through its new contract, and any explicitly preserved compatibility path still works. Use the highest layer that can observe each outcome.
- For a significant or high-risk change, use an independent reviewer when available and useful. Give it the change contract and diff, then verify its findings against the codebase.
- Evaluate received review feedback technically. Confirm it applies to this project and does not conflict with the user's decisions before changing code.

## Verify with evidence

- Run only the checks requested by the user or included in the authorized plan. Report each exact command and its observed result; distinguish checks not run from checks that passed.
- Use **Not applicable** only when the schema or scope has no such check or intentionally omits that artifact. Use **Not verified** when an applicable check lacks usable evidence.
- For a native artifact workflow, use its active schema and status. Do not require optional artifacts, treat task status as proof of behavior, or turn this advisory review into an archive prerequisite.
- Do not invent a numeric score unless the user requests one or the applicable specialist skill defines a scored gate. For frontend work, follow the frontend expert-review gate when its trigger applies. Otherwise report findings by severity and tie each finding to a requirement, scenario, task, or concrete code location when possible.

## Report readiness

Return:

1. **Blocking findings** that prevent the intended behavior, violate a critical constraint, or create a serious security or data-integrity risk.
2. **Important gaps** that leave acceptance, compatibility, recovery, or required verification incomplete.
3. **Minor observations** that do not block the stated outcome.
4. **Evidence**: checks run, their results, and material checks not verified.

Call the change ready only when no blocking or important finding remains and every material requirement has sufficient evidence. Otherwise state whether it is blocked by a defect, a missing decision, or missing verification. Never say tests, builds, or behavior passed without fresh evidence.

If the review finds a likely root cause, use `systematic-debugging` before proposing a fix. A review request alone authorizes findings, not implementation.

If the user explicitly requested both verification and archiving, finish the review first and pass its evidence and any blocking findings to `change-lifecycle` in archive mode. A verification-only request never archives the change.
