---
name: write-design
description: Use when agreed behavior needs a technical approach decision before implementation planning, especially across modules, services, data, or migrations.
---

Record the smallest technical design that lets an implementer build the agreed behavior without guessing about consequential architecture.

## Ground the design

- Read repository instructions, the agreed behavior contract, current implementation, related plans, and working-tree changes.
- Identify the actual interfaces, data ownership, dependencies, compatibility constraints, and patterns the change touches.
- If the desired behavior is still materially open, return to `brainstorm` or `write-spec` when installed; otherwise resolve the outcome before choosing an architecture.
- Use this skill only when a design decision affects multiple tasks, system boundaries, data or API contracts, security, reliability, performance, migration, or a meaningful alternative. Keep a local implementation choice in the plan when it has no cross-task consequence.

## Make and record decisions

- Separate the behavior contract from the technical approach. Do not repeat requirements or turn architecture choices into new product requirements.
- Compare two or three viable approaches only when the choice materially affects the work. State the trade-offs and recommendation. If the user delegated the choice, decide and mark it as the design call.
- Record only consequential decisions: current constraints, goals and non-goals, selected approach and rationale, important interfaces or data flow, failure and recovery behavior, compatibility or migration, and risks.
- Resolve decisions that would change requirements, scope, or task order. Leave an open question only when it can safely be answered during implementation without changing those things.
- For a large or high-risk design, ask an independent implementer to identify decisions that would force them to guess when a reviewer is available. Resolve questions using project evidence first; ask the user only when their answer changes the outcome.

## Use the repository's artifact workflow

- In an artifact-driven repository, follow the active schema, artifact graph, path, and per-artifact instructions. Update the existing design artifact instead of creating a parallel document.
- In a plain repository, follow existing documentation conventions. Create a standalone design document only when the user asks for one or the project convention calls for it; otherwise keep the technical decisions in the requested plan.
- Keep proposal, behavior spec, design, and task plan distinct. If the user asks for a complete native change, create its required artifact set in dependency order. An exact requested subset remains partial.
- Do not implement code, initialize a workflow, or publish the design as an approved user decision.

The design is ready when it honors the agreed behavior, explains consequential choices, and leaves no unresolved decision that would make the plan guess at user intent or system contracts. Continue to `write-plan` when a task sequence is requested.
