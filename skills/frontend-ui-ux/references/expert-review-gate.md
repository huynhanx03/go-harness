# Expert review gate

Use this gate for a broad redesign, a change to the shared shell or design system, or when the user asks for an expert review. Skip it for a local fix.

## Prepare

Finish the work first. Capture every screen in scope at readable size, with its role, data state, theme, language and width. Give each reviewer the same brief, constraints and captures, and the running screen if possible. Give the code reviewer the diff, `package.json` and the lockfile. Do not tell reviewers your own conclusion.

## Review

Use separate reviewers who do not see each other's findings:

1. **Visual:** hierarchy, structure, type, spacing, surfaces, fit to this product.
2. **Interaction:** the main journey, narrow widths, keyboard and accessibility, states, errors and recovery.
3. **Implementation:** reuse of existing components, component boundaries, correct use of the installed library versions, behavior, bundle size, tests.

Each reviewer reports:

- what they looked at and what they could not check;
- findings with severity, place, effect and smallest fix, ranked as in [Screen review](screen-review.md#rank-findings);
- a verdict: **PASS** (no blocker or high finding), **REVISE** (at least one), or **UNVERIFIED** (not enough evidence).

"No findings" is a valid PASS. Reviewers do not add findings to fill a report, and medium or low findings do not block. A new library or an upgrade needs a concrete benefit, checked against what the installed version already does.

Without separate reviewers, do the three passes yourself and label the result **SELF-REVIEW**. Without a rendered screen the result is **UNVERIFIED**.

## Close

Fix the blocker and high findings inside the approved scope, capture those screens again, and send them back to the reviewers who raised them, plus any reviewer whose area the fix touched. If two rounds do not settle a finding, or the fix needs a product decision or more scope, stop and report it. The gate passes when no reviewer has an open blocker or high finding.
