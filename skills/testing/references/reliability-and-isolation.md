# Reliability and isolation

Use this guide when tests are flaky, share state, depend on time or randomness, start background work, or behave differently in CI.

## Give each test its own state

- Create records, clock, random source, temporary directory and browser context per test. A lock around shared data stops simultaneous access; it does not make two tests independent.
- Set every field that decides the outcome in the test, not through a hidden default.
- Register cleanup as soon as a resource exists, so that it runs on failure too.
- Environment variables, the current directory, global clocks, singletons and fixed ports are shared by the whole process. Restore them, use a port chosen by the system, and do not run those tests in parallel.
- Share an expensive server only when each test has its own data in it.

Run a new test alone and with the full suite. If order may matter, use the runner's shuffle option and keep the seed. Shuffling finds a leak; only separate state fixes it. Run in parallel only when the state is separate.

## Control time, randomness and outside input

- Pass in a timestamp when the code needs one instant. Use a fake clock when it reads time repeatedly or sets timers.
- Seed the random source and print the seed on failure.
- Prefer recorded real responses or a contract check to handwritten fixtures that can drift. Remove credentials and personal data from recordings.
- To replay a CI-only failure, keep its toolchain, browser, locale, time zone and flags.

## Wait for signals

- Wait for the event the promise names: a message, a stored row, a completion signal, a visible state. A deadline only catches a hang.
- With no signal available, poll the condition with a deadline, read fresh state each time, and print the last state on timeout.
- A cancelled worker has been asked to stop, not stopped. Wait for it to finish when its lifetime matters.
- Use real time only when the elapsed time is the behavior.

## Test concurrency on purpose

- Force the overlap with a barrier or a held dependency, then assert the invariant: one winner, no oversell, no duplicate, all workers gone. A loop of repeated runs raises the odds; it does not prove every schedule.
- Test races that the contract or a past incident makes real.
- A race detector sees unsynchronized memory access on the paths that ran. It says nothing about transaction isolation, idempotency or deadlock.

## When a test is flaky

1. Save the exact command, seed, environment and output before changing anything.
2. Reproduce with the same command and test set. A narrower run can change the order, so treat it as a clue and not as a replay.
3. Find the first wrong state. Decide between a product bug, shared state, uncontrolled time, response order, resource limits, and the environment. For a cause in product code, use `root-cause-debugging`.
4. Fix the owner of the cause. A longer timeout, a sleep, a retry or a weaker assertion only hides it.

A pass on retry is evidence of a flake, and the report must show it as one.

If the flake blocks others and cannot be fixed now, propose quarantine: move it to a separate, visible run with a named owner and a date or a maximum count. Do this only when the user or repository policy agrees. A quarantined test protects nothing, so say what is unprotected meanwhile.
