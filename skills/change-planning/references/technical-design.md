# Technical design

Record the decisions an implementer would otherwise have to guess, and nothing else.

## Ground the design

- Read the agreed behavior, the current implementation, related documents and uncommitted changes.
- List the interfaces, data ownership, dependencies and compatibility limits the change touches.
- Settle the wanted behavior before choosing an architecture. Do not turn an architecture preference into a product requirement.

## Decide and record

- Compare two or three viable approaches only when the choice matters. Give the trade-offs and a recommendation. If the user left the choice to you, decide and label it as your design call.
- Cover what applies: constraints, goals and non-goals, chosen approach and reason, interfaces and data flow, failure and recovery, compatibility or migration, risks.
- Resolve anything that would change requirements, scope or task order. Leave a question open only when it can be answered during implementation without changing those.
- For a large or risky design, ask an independent reader which decisions they would have to guess. Answer from project evidence first.

Update the existing design document if there is one. Create a separate file only when the user asks or the repository keeps such files; otherwise put the decisions in the plan.

The design is ready when it honors the agreed behavior, explains each consequential choice, and leaves no decision that would make the plan guess.
