# Specialized testing

Use one of these methods only when the behavior or the release risk calls for it. State the claim, the environment, and what the result cannot show.

## Load and performance

Start from an objective the product or service already has: a latency percentile, throughput, a resource ceiling, queue lag. Do not invent a budget. If none exists, measure and report without a pass or fail.

| Test | Question |
| --- | --- |
| Microbenchmark | Is this operation cheaper than before? It says nothing about service capacity. |
| Load | Does it meet the objective at expected traffic? |
| Stress | How does it degrade and recover beyond that? |
| Soak | Does memory, a queue or a connection count grow over hours? |

- **Choose how requests arrive.** With a fixed number of simulated users, a slow server automatically receives fewer requests, which hides the slowdown. To measure behavior at a given traffic level, send at a constant arrival rate. Use fixed users only when real clients wait for one answer before asking again.
- Use realistic data sizes and distribution, warm up first, and check that the load generator is not the bottleneck.
- Compare against a baseline from the same machine and settings, with enough repeats to see the noise.
- Do not load production without an agreed window, limit and stop condition.

## Migrations and stored data

- Run the real migration from each supported starting version, on data that includes nulls, duplicates and old formats. Check that existing rows survive.
- Test rollback only if the project promises it. Otherwise test the way forward after a failed run.
- During a rolling deploy, old code runs against the new schema and new code may run against the old one. Test the combinations that will exist.
- Test the built artifact when packaging, generated code or migration wiring is the risk.

## Data quality and reconciliation

Turn the consumer's needs into checks: uniqueness, completeness, range, freshness, references, totals that must match. Try each check on a good dataset and on one with the defect, so that it cannot pass on empty input. Allow the lateness and gaps that the data contract allows.

## Resilience

Start with a repeatable failure at one named boundary: a timeout, a dropped connection, a partial write, a restart, a lost acknowledgement. Assert the stored state, the visible answer and the recovery. Use the real broker or database when its own delivery or durability is the claim. Broader fault injection needs an isolated target, a limit, a stop condition and an owner.

## Release checks

- A smoke test asks whether the intended build is deployed, starts, reaches its dependencies, and completes one or two critical operations. Check the build's identity first.
- A canary needs its success signal, observation window, abort threshold and rollback decided before it starts. Confirm that the threshold really stops the rollout.

## Exploration

Explore when you cannot list the failures in advance. Write down the area, the build, the question and the time limit. Turn each confirmed defect into a repeatable test. An area nobody explored is not a pass.

## AI and other variable output

- Keep fixed rules (schema, forbidden content, tool permissions) as ordinary tests. Use a grader only for what needs judgment.
- Build the dataset from real tasks, edge cases, hostile inputs and past failures.
- Check the grader against examples a person has labeled, both good and bad, before trusting its scores.
- Run each case several times and report the pass rate with the number of runs.
- Change either the system or the dataset, not both, so a shift has one explanation.
