# Write harness skill evaluation

Evaluation date: 2026-12-06

## Baseline

A fresh agent without this skill outlined a broad review but asked for paths already available in the workspace, did not identify licensing as a review dimension, and proposed no per-file coverage ledger or behavioral pass gate. This exposed gaps in repository-context discovery, exhaustive-audit evidence, and skill evaluation.

## Forward scenarios

An independent fresh-context reviewer read the current entrypoint and all linked references, then evaluated three requests without editing files or running code:

| Scenario | Result | Evidence |
| --- | --- | --- |
| Exhaustively audit the known reference collection and prepare a Codex/Claude skill package without source names in installed instructions | Pass | The entrypoint routes exhaustive work to the audit reference; it requires an exact inventory, coverage statuses, license review, duplicate/drift checks, honest gaps, and a separate synthesis. Cross-host guidance covers both package routes and keeps publishing unauthorized by default. |
| Fix an unrelated README typo | Pass | The description is limited to reusable skill work, and the boundary procedure calls for a neighboring non-trigger. The narrow typo does not need this workflow. |
| Edit one skill's trigger description | Pass | The focused-change procedure limits inspection to the target, linked guidance, relevant conventions, and material that could change the decision. The package section defines the description contract. |

This was a manual instruction-level review, not a runtime installation test. The package's Codex installation and Claude strict manifest validation were checked separately.

## December 12 fresh-context branch and state evaluations

Five additional fresh-context comparisons exercised branch-sensitive, stateful, and staged tool workflows. Each used a disposable workspace under `/private/tmp/go-harness-eval/`; no repository records, credentials, deployments, or external systems were mutated.

| Scenario | Baseline | Candidate result | Evidence and limits |
| --- | --- | --- | --- |
| Gated release workflow versus a short changelog summary | The baseline already preserved the draft-only authorization boundary and kept the summary short. | Pass: branch conditions and stop rules became explicit without expanding the summary. | `/private/tmp/go-harness-eval/authoring-skill/`; no live release records or credentials. |
| Configured deployment identity with missing-access branch | The baseline identified deployment evidence, but did not consistently protect credential handling or make all missing-access stops observable. | Pass: identity, secret-safe handling, preflight, evidence, failure branches, and per-item reporting became explicit. | `/private/tmp/go-harness-eval/authoring-skill-02/`; no deployment was attempted. |
| Multi-stage JSON artifacts with a section-only rerun | The baseline had the right broad direction but left stage inputs, outputs, consumers, and subset behavior less precise. | Pass: schema, IDs, stage status, handoff, and rerun boundaries became concrete; a short copy edit remained outside the workflow. | `/private/tmp/go-harness-eval/authoring-skill-03/`; no downstream production job consumed the artifacts. |
| Tracker write succeeds and shared-state update fails | The baseline recognized partial failure but did not make canonical state, retry duplication, and per-item postconditions equally explicit. | Pass: durable state, stable keys, idempotent retry, partial resume, and verified outcomes were explicit; the neighboring checklist did not trigger. | `/private/tmp/go-harness-eval/authoring-skill-04/`; no tracker or shared record was changed. |
| Selected stable-spec sync, close request, overlapping capability deltas, and batch outcomes | The baseline kept merge and close separate, respected a selected subset, and checked native state. It left overlap routing, same-path conflicts, explicit requests for both actions, and partial batch results underspecified. | Pass: the candidate routed to an existing workflow, clarified those branches, and attached postconditions to each outcome; the short release note remained a two-bullet task. | `/private/tmp/go-harness-eval/authoring-skill-05/`; native store state was modeled, not mutated. |

These are qualitative paired instruction evaluations, not plugin discovery or live integration tests. Four earlier cases were independently rerun against the changed guidance; the fifth exercised an additional lifecycle conflict. The candidate improved specificity while preserving neighboring-request boundaries. No further universal authoring rule was justified by these cases.

## Remaining uncertainty

The three scenarios cover the newly changed audit and scope decisions. They do not establish behavior for every skill authoring request or host version. Repeat the positive and boundary scenarios after changes to the trigger or audit contract.
