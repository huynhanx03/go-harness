# Sources: testing, debugging, verification, research notes

The files named here are relative to `skills/`. Repository links were read at these commits: mattpocock/skills 688f28b, obra/superpowers 522986d, trailofbits/skills c8b8821, cloudflare/security-audit-skill ff8913c, getsentry/skills 6bc9c0e, addyosmani/agent-skills 702dac3, jpenagg/sre-agent-skills ab820bd.

## Testing

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Test where the rule is owned, run at the smallest size that can break the promise | testing/SKILL.md | All tests. Scope (what is validated) and size (what it runs on) are separate | https://abseil.io/resources/swe-book/html/ch11.html | 2026-12-25 |
| Enter through the interface callers use; one behavior per test; literal expected values; no logic in tests | testing/SKILL.md, testing/references/techniques.md | All tests; table loops are the usual exception | https://abseil.io/resources/swe-book/html/ch12.html | 2026-12-25 |
| Real dependency, then checked fake, then stub | testing/SKILL.md, testing/references/backend.md | When the real one is fast and deterministic enough. Other schools of testing isolate more | https://abseil.io/resources/swe-book/html/ch13.html ; https://testing.googleblog.com/2024/02/increase-test-fidelity-by-avoiding-mocks.html | 2026-12-25 |
| Assert calls only when they change something outside | testing/SKILL.md, testing/references/backend.md | Counting reads is fine when the count is the promise. Zero-call assertion for a forbidden effect: own judgment, follows from the same section | https://abseil.io/resources/swe-book/html/ch13.html | 2026-12-25 |
| Only a failed assertion counts as red; a build error is a first step | testing/SKILL.md | Compiled languages. Some authors count a compile error as a failing test | https://tidyfirst.substack.com/p/canon-tdd ; http://butunclebob.com/ArticleS.UncleBob.TheThreeRulesOfTdd | 2026-12-25 |
| Weigh speed, upkeep, resources, reliability and closeness to production; no fixed ratio | testing/references/techniques.md | Choosing between two levels that both prove the promise | https://testing.googleblog.com/2024/10/smurf-beyond-test-pyramid.html | 2026-12-25 |
| Build valid generated values instead of filtering | testing/references/techniques.md | Property-based tests | https://hypothesis.readthedocs.io/en/latest/tutorial/adapting-strategies.html | 2026-12-25 |
| Replaying fuzz seeds is a regression test, not a campaign | testing/references/techniques.md | Go tooling runs seeds in a normal test run; other tools differ | https://go.dev/doc/security/fuzz/ | 2026-12-25 |
| Real engine at the production version, no floating tag, mapped ports | testing/references/backend.md, testing/references/reliability-and-isolation.md | Tests that start containers | https://www.docker.com/blog/testcontainers-best-practices/ | 2026-12-25 |
| Test the recovery that is promised; report a missing one, do not add it | testing/references/backend.md | Test tasks. Own judgment: keeps a test task from changing the product | own judgment | - |
| Prefer user-event; query by role, label, text, test ID last | testing/references/frontend.md | Testing Library | https://testing-library.com/docs/user-event/intro ; https://testing-library.com/docs/queries/about/ | 2026-12-25 |
| Assert payloads for saves, visible results for reads | testing/references/frontend.md | Exception in the source: requests with no visible result, and one-way requests | https://mswjs.io/docs/best-practices/avoid-request-assertions | 2026-12-25 |
| No `networkidle`; retrying assertions; no one-shot `isVisible()` | testing/references/frontend.md | Playwright tests; marked discouraged from release 1.33 | https://playwright.dev/docs/api/class-page ; https://playwright.dev/docs/best-practices | 2026-12-25 |
| Login state stays out of source control; fresh context per test | testing/references/frontend.md | Playwright | https://playwright.dev/docs/auth | 2026-12-25 |
| A clean accessibility scan is not proof | testing/references/frontend.md | Automated checkers | https://www.w3.org/WAI/test-evaluate/tools/selecting/ | 2026-12-25 |
| Contract holds only what the consumer uses; one rejection case | testing/references/distributed-and-async.md | Consumer-driven contracts | https://docs.pact.io/consumer/contract_tests_not_functional_tests | 2026-12-25 |
| Check against the versions deployed now | testing/references/distributed-and-async.md | Services released separately | https://docs.pact.io/pact_broker/can_i_deploy | 2026-12-25 |
| Compare a schema with the released one in CI | testing/references/distributed-and-async.md | Protocol Buffers and similar; does not see a changed meaning | https://buf.build/docs/breaking/ ; https://protobuf.dev/best-practices/dos-donts/ | 2026-12-25 |
| Read an emulator's limitations first | testing/references/distributed-and-async.md | Broker emulators | https://docs.cloud.google.com/pubsub/docs/emulator | 2026-12-25 |
| Replay checks step order and type, not inputs or timers | testing/references/distributed-and-async.md | Replay-based workflow engines. The skill says to check your own engine | https://docs.temporal.io/workflow-definition | 2026-12-25 |
| Test environment skips time and runs real steps unless replaced | testing/references/distributed-and-async.md | Checked for one engine's Go SDK; worded as "some environments" | https://docs.temporal.io/develop/go/best-practices/testing-suite | 2026-12-26 |
| Quarantine only visibly, with an owner and a limit; no bare sleeps | testing/references/reliability-and-isolation.md | Flaky tests that block others; user or repository policy must agree | https://martinfowler.com/articles/nonDeterminism.html | 2026-12-25 |
| A pass on retry is a flake | testing/references/reliability-and-isolation.md | Playwright reports it as flaky; other runners may hide it | https://playwright.dev/docs/test-retries | 2026-12-25 |
| Constant arrival rate when measuring at a traffic level | testing/references/specialized-testing.md | Fixed users only when clients really wait for an answer | https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/ | 2026-12-25 |
| Mutation results are read one by one; compile errors are not kills | testing/references/audit-and-quality.md | Any mutation tool | https://testing.googleblog.com/2021/04/mutation-testing.html ; https://stryker-mutator.io/docs/mutation-testing-elements/mutant-states-and-metrics/ | 2026-12-25 |
| `go test -overlay` for a planted defect | testing/references/audit-and-quality.md | Go. Run locally on 1.23.0; `go help build` describes the flag | https://pkg.go.dev/cmd/go | 2026-12-25 |
| No coverage target | testing/SKILL.md | Unless the repository sets one | https://testing.googleblog.com/2020/08/code-coverage-best-practices.html | 2026-12-25 |
| Permission per item in batch and stream; cursor and cache key bound to the caller | testing/references/security-and-boundaries.md | Systems with batch, streaming, consumers or cursors | https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/PROTOCOLS-RPC-AND-MESSAGING.md ; https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/DATA-ISOLATION-AND-LIFECYCLE.md | 2026-12-25 |
| Planted instructions and forbidden actions for an agent; judge by effect | testing/references/security-and-boundaries.md | Agents with tools | https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/DELEGATION.md ; https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/AI-AND-LLM.md | 2026-12-25 |
| No constructor, field or flag that only tests use | testing/SKILL.md, testing/references/security-and-boundaries.md | Production code. The Go guide allows test configuration in a separate, dedicated package when the real thing cannot be used. Some codebases accept internal test seams; repository rules win | https://google.github.io/styleguide/go/best-practices ; https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md | 2026-12-26 |

## Root-cause debugging

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Stop the harm first, keep the evidence | root-cause-debugging/SKILL.md | A running outage; the change itself needs authorization | https://sre.google/sre-book/effective-troubleshooting/ ; https://sre.google/sre-book/managing-incidents/ | 2026-12-25 |
| Know which build is running | root-cause-debugging/SKILL.md | Deployed or local processes | https://github.com/trailofbits/skills/tree/main/plugins/patching-bugs ; https://kubernetes.io/docs/concepts/containers/images/ | 2026-12-26 |
| One command that goes red on the exact symptom; minimise; raise the failure rate | root-cause-debugging/SKILL.md | Before any fix | https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md | 2026-12-25 |
| A setup crash is a different failure | root-cause-debugging/SKILL.md, verify-work/SKILL.md | Idea only; the source is share-alike licensed | https://github.com/trailofbits/skills/blob/main/plugins/patching-bugs/skills/prove-patch/SKILL.md | 2026-12-25 |
| Three to five ranked causes, each falsifiable | root-cause-debugging/SKILL.md | Not when one line is already proven. The number is judgment | https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md ; https://sre.google/sre-book/effective-troubleshooting/ | 2026-12-25 |
| `git bisect run`; exit code 125 skips | root-cause-debugging/SKILL.md | An earlier version worked; use a separate worktree (own judgment) | https://git-scm.com/docs/git-bisect | 2026-12-25 |
| What to do when it cannot be reproduced | root-cause-debugging/SKILL.md | No red signal available | https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md | 2026-12-25 |
| Stop after three failed fixes | root-cause-debugging/SKILL.md | The number is judgment, not a measurement | https://github.com/obra/superpowers/blob/main/skills/systematic-debugging/SKILL.md | 2026-12-25 |
| "Symptom gone" is not proof | root-cause-debugging/SKILL.md | Restarts, cache flushes, lower traffic | https://github.com/jpenagg/sre-agent-skills/blob/main/skills/postmortem/SKILL.md | 2026-12-25 |

## Verify work

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Read every hand-written line; name what was not reviewed | verify-work/SKILL.md | Generated and data files may be scanned | https://google.github.io/eng-practices/review/reviewer/looking-for.html | 2026-12-25 |
| Pin base and head, non-empty diff | verify-work/SKILL.md | Reviews of a branch or commit | https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md | 2026-12-25 |
| Removed lines: what did they guarantee | verify-work/SKILL.md | Refactors and removals | https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/DIFF-REVIEW.md | 2026-12-25 |
| Proof for each claim | verify-work/SKILL.md | Before saying fixed, passing or done | https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md | 2026-12-25 |
| Three results: pass, fail, could not run | verify-work/SKILL.md | Every check. The source says it for a review tool's output; extended to all checks (own judgment). Idea only, share-alike license | https://github.com/trailofbits/skills/blob/main/plugins/second-opinion/skills/second-opinion/SKILL.md | 2026-12-26 |
| Scan the diff for weakened checks | verify-work/SKILL.md | Before calling a change ready | https://github.com/addyosmani/agent-skills/blob/main/skills/constraint-driven-development/SKILL.md | 2026-12-25 |
| Reviewer gets the contract, not the conclusion | verify-work/SKILL.md | Independent reviews | https://github.com/addyosmani/agent-skills/blob/main/skills/doubt-driven-development/SKILL.md | 2026-12-25 |
| Clarify unclear comments first; one verdict per finding; stop when fixes breed findings | verify-work/SKILL.md | Review feedback and loops | https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md ; https://github.com/trailofbits/skills/blob/main/plugins/code-improver/skills/code-improver/SKILL.md | 2026-12-25 |
| Five facts per finding; closed list of reasons to drop | verify-work/references/finding-evidence.md | Defects. Written for security; extended here to money and data errors (own judgment) | https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/unit-review/candidate-rules.md ; https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/unit-review/verify.md | 2026-12-25 |
| Evidence labels; weaker does not refute stronger | verify-work/references/finding-evidence.md | Findings and refutations | https://github.com/getsentry/skills/blob/main/skills/review-loop/SKILL.md | 2026-12-25 |
| Severity apart from confidence; conditional findings | verify-work/references/finding-evidence.md | Severity examples for money and stored data are own judgment | https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/prompt-parts.md | 2026-12-25 |
| Second reader only for blocking findings below high confidence | verify-work/references/finding-evidence.md | The source measured both lost and removed findings on its own test set | https://github.com/cloudflare/security-audit-skill/blob/main/skills/security-audit/DIFF-REVIEW.md | 2026-12-25 |
| A name is not evidence; list the searches | verify-work/references/finding-evidence.md | Claims that something is or is not there. Idea only, share-alike license | https://github.com/trailofbits/skills/tree/main/plugins/spec-to-code-compliance | 2026-12-25 |
| Search for the same mistake elsewhere, widening one step at a time | verify-work/references/finding-evidence.md, root-cause-debugging/SKILL.md | After a confirmed defect. Idea only, share-alike license | https://github.com/trailofbits/skills/tree/main/plugins/variant-analysis | 2026-12-25 |

## Research notes

| Rule | File | Applies when | Source | Checked |
| --- | --- | --- | --- | --- |
| Read a rule's whole section; record scope, exceptions, strength, version | research-notes/references/research-and-evidence.md, research-notes/SKILL.md | Rules, style guides and standards. Example: a getter rule that names its own exception for remote calls, in a guide that ranks its documents | https://google.github.io/styleguide/go/decisions#getters ; https://google.github.io/styleguide/go/index | 2026-12-25 |
| Run the repository's own validator on changed files | research-notes/references/repository-publishing.md | Unless the user excluded it. Same rule as in verify-work | own judgment | - |
