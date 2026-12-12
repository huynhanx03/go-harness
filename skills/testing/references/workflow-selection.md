# Testing workflow selection

Read this guide when choosing how tests fit into a behavior change, legacy refactor, test-only request, acceptance workflow, or visual change. The development discipline and the test level are separate decisions: TDD can be used at a service boundary, and an end-to-end test can be written after implementation when its feedback cost makes test-first impractical.

## Choose the work discipline from the change

| Work shape | Useful approach | Evidence to keep honest |
| --- | --- | --- |
| New behavior or bug fix with a clear contract and tests in scope | Use a short behavior-level red-green cycle, one vertical slice at a time. Add only the next test needed to learn or implement the behavior. | The intended assertion failed against the unfixed behavior, then passed after the authorized change. |
| Add tests for behavior that already exists | Write tests against the current implementation and run them. A first-run pass is normal. | Do not rewrite production code to manufacture a red phase or claim TDD. |
| Unfamiliar or undocumented legacy behavior before refactoring | Capture representative current behavior as characterization evidence. Separate observed behavior from the intended contract before changing a golden or assertion. | A characterization test detects change; it does not prove the old result is correct. Preserve only behavior the contract says to keep. |
| Pure structural refactor with a trustworthy suite | Run existing behavior tests before and after the refactor; add a characterization test only for an important behavior not protected by the current suite. | Tests should survive internal renames and movement when the public behavior is unchanged. |
| Tests-only regression request | Add a test at the boundary that owns the defect. Keep production files untouched, even if the test exposes a bug. | A failing test is a valid result when it reaches the intended behavior assertion. Report the failure without weakening it. |
| Configuration, wiring, generated output, or an acceptance journey | Choose the smallest integration or artifact check that proves the actual boundary. Build or inspect the whole design first when several components must fit together. | Do not force a tiny unit-test cycle where the only oracle is a fabricated value or where setup failure dominates the feedback loop. |
| Subjective visual, content, or model output | Automate stable invariants and deterministic contracts; use focused human review for quality that has no objective oracle. | A screenshot or text snapshot records one decision; it does not prove taste, usability, or semantic quality. |

Test planning may enumerate the behavior cases before implementation. Test-first coding should still proceed in vertical slices; do not write a large batch of tests for imagined internal structure, then implement the whole batch at once. A project may use a different disciplined cadence, but the implementation is not complete until the changed behavior has meaningful, passing evidence and known gaps are reported.

## Run a useful red-green-refactor cycle

1. State one observable behavior, its owner, and an independent expected result.
2. Write the smallest test that expresses that behavior through the owning boundary.
3. Run it before the fix. Confirm it reaches the assertion and fails because the behavior is missing or wrong.
4. Make the smallest correct implementation change within scope. Do not add speculative behavior merely to satisfy imagined future cases.
5. Run the focused test, then the relevant surrounding suite. Review the design and test readability while green; refactor when it improves the real design without expanding the user's scope.
6. Add the next case only when it tests a distinct contract branch, boundary, effect, or regression risk.

A compile error, missing fixture, selector error, unavailable service, or test discovery problem is not a behavior-level red. Fix the test setup or mark unavailable evidence accurately, then establish a real behavior signal. Keep the test list small enough to guide the next slice, and update it when new evidence changes the understanding of the behavior.

TDD improves feedback; it does not decide the system architecture, prove the requirements are complete, or make a low-level test the right boundary. Think about the surrounding design and the full behavior contract before committing to a sequence of tiny changes. After a slice is green, ask whether the structure still fits the broader design rather than keeping the first implementation because its test passed.

## Turn requirements into executable examples

When a user story, support issue, or business rule supplies concrete examples, keep the domain language visible. Express a scenario as relevant starting state, action, expected outcome, and consequential effects or non-effects. Given/When/Then, Arrange/Act/Assert, a decision table, or named test cases are different ways to make that contract reviewable; no particular syntax or BDD tool is required.

An acceptance test should be readable by the people who define the behavior, but it should run at the cheapest boundary that proves the promise. Put detailed rule combinations at the service, API, or domain behavior owner; use a smaller browser journey to establish routing, authentication, and frontend-to-backend wiring. Do not make every business rule travel through the UI.

## Keep test code as production-quality review material

- Use one primary action per test. Several assertions are appropriate when they jointly establish that action's contract, including required side effects and forbidden side effects.
- Keep Arrange, Act, and Assert recognizable. Extract repeated irrelevant setup only after it obscures multiple tests; helpers should expose behavior-defining inputs and must not calculate `want` using production logic.
- Prefer names that state the behavior and condition. Make each failure point to the meaningful input and expected-versus-actual result.
- Use a test DSL or composed assertion only when it makes a repeated domain concept clearer. Keep its vocabulary obvious and verify important semantics are not compressed into unexplained strings or hidden defaults.
- Reuse ordinary project fixtures and assertion libraries when they help. Avoid building a second test framework or a helper chain that makes a reviewer open several files to understand a case.

