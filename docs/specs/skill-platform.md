# Shared skills for Codex and Claude Code

## Outcome

A developer installs go-harness once per CLI and can get guidance from an early idea through implementation and evidence-backed completion. A maintainer adds a skill once and ships it to both platforms.

## Requirements

- Make one public skills CLI command the default installation path for both hosts. A new user needs neither a checkout nor GitHub repository membership. Offer native plugin installation in at most two commands per host and support local paths for development. Document an example invocation and the verified update path.
- Keep each skill in `skills/<name>/SKILL.md`. Keep platform metadata separate. A new skill adds one directory, one README entry, and necessary cross-links. Release versions agree across manifests.
- Write all plugin content in English. Keep Bash examples comment-free. The installed plugin works without the reference repositories or a frontend toolchain.
- Ship fifteen independently usable skills with distinct triggers: `change-workflow`, `brainstorm`, `write-spec`, `write-design`, `write-plan`, `execute-plan`, `systematic-debugging`, `verify-work`, `testing`, `research-notes`, `sync-specs`, `archive-change`, `react-engineering`, `frontend-ui-ux`, and `write-harness-skill`.
- The `testing` skill plans, writes, runs, reviews, or assesses tests across frontend, backend, and full-stack behavior. It routes by request scope, uses focused references, and preserves project test conventions.
- Connect those skills into a proportional path: clarify intent when needed, specify changed behavior, record consequential technical choices, plan dependent tasks, execute only when authorized, debug failures by evidence, verify before completion claims, sync durable specs without closing a change only when requested, and archive one or more changes only when requested. Skip stages that add no value to a small or behavior-preserving change.
- Keep behavior contracts, technical design, implementation tasks, and verification evidence distinct. Carry confirmed decisions and repository facts across stages without asking the user to repeat them.
- React engineering covers state, composition, data flow, and measured performance. Frontend work builds on existing components and includes its expert critique gate. Skill authoring produces a distinct trigger and a testable outcome.
- A skill that persists or resumes work identifies its authoritative record, valid state transitions, duplicate-safe retry behavior, authorized write boundary, and verified postcondition. Stateless skills do not acquire lifecycle steps without a task need.
- A complex tool workflow identifies its applicable branches, protects credentials, and validates the schema and identifiers of artifacts before passing them to dependent stages.
- Frontend work explicitly distinguishes a greenfield site from an existing-product refactor. Greenfield work derives routes and page structure from the agreed brief; refactors preserve verified behavior and conventions. Both reuse installed components and libraries, make product-specific design choices, and verify rendered screens before completion.
- Test guidance produces readable, behavior-sensitive evidence for frontend and backend work. It uses TDD when the behavior and scope call for it, selects the owning test boundary, considers the relevant failure and recovery cases, and reports untested behavior without inventing product contracts.
- Research notes turn books, papers, documentation, media, and other source material into claim-grounded, teachable explanations; support bilingual parity and source-grounded oral practice; adapt to unfamiliar repositories without assuming a domain, publishing framework, source provider, or visualization tool.
- Specifications and plans remain implementation-ready and traceable: every material requirement has an observable scenario, each scenario maps to ordered repository tasks, and each task has a real verification path. Existing change systems stay authoritative.
- Research material is synthesized into original portable instructions. Installed skill content contains no research-source links or names; copyright and license notices required for redistribution remain intact outside workflow prose.
- When a project already uses a specification workflow, its current contract, schema, and artifact dependencies remain authoritative. Do not initialize a workflow or force its artifacts on projects that do not use it.

## Acceptance

1. Install in clean configurations for Codex and Claude Code, open another repository, discover all fifteen skills, and invoke the workflow entrypoint. Repeat from GitHub once the release revision is available.
2. Add a disposable skill and update an existing installation. It appears once and previous skills still work.
3. Start from a vague product goal and verify the workflow asks only material, evidence-grounded questions, separates decisions from recommendations, and produces a concrete brief without writing unrequested artifacts.
4. Start from a behavior change in a project with an active artifact-driven change. The workflow reuses its capability, schema, and artifact order. Repeat in a plain project and confirm neither host initializes a workflow or invents current behavior.
5. Exercise direct small-change, behavior-preserving refactor, implementation, debugging, and review requests. The workflow skips unnecessary stages, preserves scope, identifies causes before fixes, and reports checks as passed only with evidence.
6. Exercise explicit standalone spec sync and confirm the selected deltas are merged, native validation runs, and the change remains active.
7. Exercise an explicit archive request for one complete change, one incomplete change, and a batch with overlapping capability deltas. The workflow uses the selected store, checks artifact and task state, resolves sync and lifecycle choices, preserves compatible implemented deltas, verifies each archive, reports partial outcomes, and never archives automatically after implementation or review.
8. Refactor the scoped RabbitLens Vite dashboard flow using both React and UI skills. Compare the same route, fixtures, theme, locale, and desktop/mobile viewports before and after. Verify data-state correctness, component reuse, keyboard navigation, recovery states, hierarchy, and task completion in the running application.
9. Build a separate greenfield Next.js product page from an agreed product brief. Verify that route and section scope follows the brief, image-led hierarchy supports the main action, content remains truthful, and the page works at narrow and wide viewports.
10. Give independent UI/UX craft, UI interaction, and React implementation reviewers the same code and rendered evidence. Each reviewer returns an evidence-backed pass or actionable revision; resolve high-severity findings and obtain all required passes before declaring a broad UI change complete.
11. Exercise the testing skill on a React behavior change and a Go service behavior with database or external boundaries. Verify case selection, meaningful independent assertions, readable test structure, top-down ownership, relevant failure paths, and honest command results. Do not add tests that only cover constructors, constants, or plain data transfer.
12. Exercise the idea-to-delivery workflow on a vague greenfield request and a behavior-preserving refactor. Verify that the first produces a grounded behavior spec and executable plan, while the refactor preserves the existing contract without inventing product requirements or a duplicate route inventory.
