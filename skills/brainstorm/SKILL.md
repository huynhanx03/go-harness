---
name: brainstorm
description: Explores a rough idea with the user until the goal, scope and open decisions are clear, then points to the next step. Use when the user asks to brainstorm, think something through, compare options or be interviewed, or when a request to build something leaves its goal, users, scope or behavior undecided. Skip when the wanted behavior is already stated.
---

Turn an early idea into a clear direction without a long questionnaire, and without creating files before the user asks for them. The user's and the project's instructions win over the defaults here.

## Choose the depth

- Request already specific enough: skip exploration and go to the matching step under "Hand off".
- Explore when the user asks to, or when an open choice would change the outcome, scope, compatibility, permissions or acceptance.
- Small open choice that repository evidence or a stated preference settles: decide it, say why, and move on.

## Explore from evidence

- Read the conversation and the user's material first. In an existing project, also read its instructions, the relevant code, specs, active plans and uncommitted changes. Never ask for a fact you can look up or a decision already made.
- Establish who the work serves, what they need to get done, why it matters, and what would make the result fail even if it works technically. Cover only the parts that affect this request.
- Ask in short rounds. Put the questions that are open now and independent of each other in one numbered list, each with your recommended answer and what it changes. Hold back any question that depends on an unanswered one.
- When several directions are viable, describe up to three with their trade-offs and recommend one. If the user leaves the choice to you, make it and label it as your proposal.
- Keep confirmed decisions, verified facts, assumptions, recommendations and open questions separate. A recommendation is not an approval.
- Use a small text sketch when it settles a visual or multi-step question faster than prose.

**When nobody can answer** (headless, scheduled or delegated run): do not end on a question. Take the safest reversible reading, record it as an assumption with what changes if it is wrong, and continue as far as the request authorizes. Stop only the part whose next step is destructive or outside the request, and report that question with your recommended answer.

## Hand off

When the direction is clear, play it back once: outcome, audience, scope, constraints, how success will be shown, decisions made, and questions still open. Then go only as far as the request authorizes.

| The user asked for | Next step |
| --- | --- |
| Discussion only | Summarize and stop. Do not edit files. |
| A spec, a technical design, or a plan | `change-planning`, for that artifact only |
| A small, low-risk change | Implement it directly. Do not write a spec or plan first. |
| A substantial change to be built | `change-planning` for the parts still undecided, then `execute-plan`, then `verify-work` |
| A fix for a bug or failing check | `root-cause-debugging` |
| The cause of an alert or production symptom | `incident-investigation` |

- Authorization does not grow along the way. Discussion permits reading, a request for a spec or plan permits those files, and a request to build permits the change and its checks. None of them permits publishing, merging, deploying or destructive work.
- Carry decisions forward. Do not ask for them again or seek approval of the same scope at each step.
- If a named skill is not installed, do that step directly.

The idea is ready to hand off when an implementer can tell what outcome is wanted, for whom, what is in scope, and which decisions remain open.
