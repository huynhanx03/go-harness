# Behavior specification

Write the smallest contract that lets product and engineering agree on what must change.

## Starting point

- **New product or capability:** specify the first useful user journey. Say that the behavior is proposed. Do not fill gaps with invented routes, APIs or data sources.
- **Change to existing behavior:** read the current spec, code and tests. Reuse the established capability name. Name the prior behavior, the new result under the same trigger, and what stays compatible.
- **Bug fix:** state the failing behavior and the corrected result under the same trigger, with a scenario that tells them apart.
- **Refactor:** no spec if nothing observable changes. A redesign, a new control, or a changed error or recovery flow is a behavior change even when it is called a refactor.

Keep one intent per spec. Split outcomes that can ship or be decided separately, unless splitting leaves a flow or its recovery incomplete.

## Requirements

- Describe what a user or calling system can observe, not code structure. Two different implementations should both be able to satisfy it.
- Name an implementation constraint only when compatibility, privacy, security, reliability or the user's explicit choice requires it.
- Write one independently testable obligation per requirement: trigger, condition, observable result. Do not turn a preference into a must.
- Include a non-goal only when it prevents a likely misunderstanding.

| Vague | Make it observable |
| --- | --- |
| The page is fast | Name the interaction and the agreed target. No target yet: list it as an open decision, do not choose one silently. |
| Errors are handled | Name the failure, what the user keeps, what they see, and how they recover. |
| Access is secure | Name the role and the allowed or denied operation. |
| Empty values look good | Separate an empty list, a real zero, an unavailable value and a failed request. |

## Journeys and states

For each important flow, settle five things: how the user enters and with what role and input, what they need to know before acting, what the action does and whether it can be undone, what changes afterwards, and how they continue after a failure.

A state table exposes gaps before you write scenarios. Include only states the product can reach.

| Condition | User sees | User can do | System keeps |
| --- | --- | --- | --- |
| Pending | Progress and context | Wait or continue elsewhere | Current input |
| Partial or restricted data | Which values are missing | Use the valid ones | No claim of overall success |
| Failed action | What failed, what is unchanged | Retry, correct or leave | Recoverable input |

## Scenarios

- Use the repository's format, usually Given / When / Then, with its real roles and terms. Keep one outcome per scenario.
- State preconditions that change the result, such as permission or data freshness.
- Avoid private method names, database fields, and exact wording unless the wording is contractual.
- A scenario earns its place if it would fail when the behavior is removed. Do not restate a requirement in other words.

## Boundaries worth checking

Add a scenario only when the condition changes visible behavior, data integrity, permission or recovery:

- First use, repeated use, and a half-finished flow.
- Invalid or newly unavailable input; empty, zero, partial and stale data.
- Role differences, and access lost during the flow.
- Duplicate submit, refresh, back, conflict and retry.
- Locale, time zone, units, theme or screen size, when they change meaning.
- Existing API clients, saved data and URLs.

## Template

Use this when the repository has no format of its own. Drop headings that do not apply.

```markdown
# Change name

## Outcome

## Current behavior

## Scope

## Requirements

## Acceptance scenarios

## Constraints and assumptions

## Open decisions
```

## Review

- Every requirement has at least one scenario, and every scenario can be checked at the layer that owns the behavior.
- No outcome depends on an unstated role, data source or product decision.
- A plan could be written from this without deciding product behavior again.
- Assumptions and open decisions are visible, narrow, and assigned to someone when the owner is known.
