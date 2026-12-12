# React Engineering Skill Evaluation

## Baseline Without Go-Harness Guidance

**Scenario:** Review RabbitLens's overview React implementation before adding another dashboard section. Identify concrete React architecture or performance issues, recommend patterns, and separate measured concerns from premature optimization.

**Target:** `self/RabbitLens/website/src/features/overview/overview-page.tsx` and its overview query/view-model code.

**Observed findings:**

1. `nodesQuery.data ?? []` fed the view model while node data could be unavailable, so the page could present an unknown node total as zero. The review correctly distinguished absent data from a real zero and recommended carrying query status into the presentation.
2. The page combines query state, permission gating, derived capabilities, metric definitions, and section rendering. The review suggested splitting around existing section and data boundaries when extending the route.
3. The review rejected memoizing small metric arrays or wrapping every stat in `React.memo` without evidence. It treated view-model optimization as conditional on profiling or unusually large inputs.

**Skill targets:** preserve unknown/loading/error/success states when deriving React views; choose component boundaries around behavior and state ownership; rank network and data correctness before render micro-optimization; require measurements for performance claims.

The same scenario is repeated with the skill loaded. The comparison records whether the review preserves these behaviors and avoids imposing a refactor that the evidence does not support.

## Forward Test With the Skill

The fresh-context review confirmed the false zero and traced it from the disabled or pending query through `data ?? []`, the view-model count, and the rendered node total. It found no measured performance issue and did not recommend additional memoization, virtualization, or context.

The review also noticed optional node status fields. It classified this as an **unconfirmed risk** and requested endpoint-contract evidence before recommending a behavior change. That distinction prevented a permissive local schema from being mistaken for proof that normal API responses omit those fields.

## Trigger Boundary

- Go service status logic: do not activate; use the backend route.
- React typography, color, and spacing only: use `frontend-ui-ux`.
- React provider/query ownership and Next.js server/client behavior: activate `react-engineering`.
