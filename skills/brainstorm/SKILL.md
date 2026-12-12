---
name: brainstorm
description: Use when the user wants to explore an idea or a request leaves important goals, users, scope, or behavior undecided.
---

Help the user turn an early idea into a clear, grounded direction without forcing a questionnaire or creating files before they ask.

## Choose the right depth

- If the request is already specific enough for the requested work, continue directly with that stage.
- Explore when the user asks to brainstorm or when an unanswered choice could materially change the product outcome, scope, compatibility, permissions, or acceptance.
- Keep a small decision inside the work when repository evidence or the user's stated preference resolves it. State the call and why.

## Explore from evidence

- Read prior conversation and user-provided material first. In an existing project, inspect repository instructions, relevant code, specs, active plans, and working-tree changes before asking factual questions.
- When the project uses a change or artifact workflow, resolve its configured root and store, then inspect active changes and durable specs for relevant context. Exploration remains conversational; create or update artifacts only when the user asks to capture the result. If no workflow is configured, keep exploring without initializing one.
- Identify who the work serves, what they need to accomplish, why it matters, and what would make the result fail even if it technically works. Cover only the parts that affect this request.
- Ask one concise, project-specific question at a time when its answer changes what should be built. Explain the consequence it resolves. Never ask for facts available in the project or repeat a decision the user already made.
- When multiple viable directions materially affect the outcome, describe up to three concrete options, their trade-offs, and a recommendation. When the user delegates the choice or one approach clearly fits, make the call and label it as your proposal.
- Keep user decisions, verified facts, recommendations, assumptions, and open decisions distinct. A recommendation is not user approval.
- For a visual or multi-step flow, use a small text sketch when it clarifies the choice. Use frontend design tools only when the user wants to compare actual visual directions.

## Converge and hand off

When the direction is clear enough, play it back briefly: intended outcome, audience, scope, constraints, success evidence, confirmed decisions, and any consequential open question. Invite correction once at a natural boundary; do not repeat the same summary after every answer.

Then continue only as far as the request authorizes:

- Conversation only: summarize the direction and stop without editing artifacts.
- Behavior contract requested: continue to `write-spec` when installed; otherwise capture the agreed observable behavior within this request.
- A technical approach needs a durable decision: continue to `write-design` when installed; otherwise record only the consequential choice and rationale.
- An implementation sequence requested: continue to `write-plan` when installed; otherwise map the agreed work to ordered tasks and checks.
- Implementation requested: use `change-workflow` when installed to select the remaining stages.

If a material decision remains open, ask that question before writing a dependent artifact. If the user asked you to choose, record the assumption and its consequence and keep moving. Brainstorming allows read-only inspection and discussion; it does not authorize implementation or artifact edits by itself.

The exploration is ready to hand off when an implementer can tell what outcome is wanted, for whom, what is in scope, and which important decisions remain. Small tasks can be ready without a written brief.
