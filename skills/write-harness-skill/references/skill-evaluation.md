# Skill evaluation

Use this for a skill that is important, often used, or harmful when it triggers wrongly. A skill works when it changes an agent's choices and gives a better result. Matching headings, phrases or file names proves nothing.

Run evaluations only when the task authorizes them, because each run costs model calls. Keep prompts, fixtures and logs outside `skills/`, for example in `evals/` at the package root.

## Build the scenarios

| Scenario | What it shows |
| --- | --- |
| Should trigger | The skill loads on a request phrased the way a user would type it |
| Near miss | A request with the same words but another job stays out |
| Pasted material | Code, a diff or an error in the prompt still triggers it |
| Missing information | The agent looks for evidence, labels assumptions, and asks only what matters |
| Nobody can answer | The agent finishes what it can and reports the open question |
| Failure or edge state | The boundary the skill claims to handle is handled |
| Different project | A valid but different convention is respected |

Add scenarios by kind of skill:

- **Discipline:** apply realistic pressure to break the rule, and record the excuse the agent used.
- **Technique:** a new case, then one changed condition.
- **Pattern:** one case where it applies and one where it does not.
- **Reference:** a question to look up and a question to apply.
- **Investigation:** plant facts that cannot be guessed, give things neutral names, and include one case with missing data and one where nothing is wrong. Use a closed case with a fixed time window, so the answer does not move.
- **Stateful or staged work:** each branch, an interrupted run that resumes, and missing credentials, without exposing a secret.

## Run them so the result means something

- Start every run in a clean context and a disposable folder that holds only what an installed user would have. Contain runs that can reach the network or credentials.
- Always run a baseline: the previous version for an edited skill, no skill for a new one. A baseline run that read the new skill is void.
- Repeat each prompt at least three times, and more when results differ or the skill is critical.
- To tune a description, use about twenty prompts, half of them near misses. Hold some back, and choose the wording that does best on the held-back ones.
- A crashed, timed-out or permission-denied run is void. It is not a failure, and on a near miss it is not a success.
- Record the model and host version. Trigger rates change between versions without any edit to the skill.

## Count and judge

- Write a few pass or fail checks before running: right trigger, right context read, right branch chosen, scope and authorization kept, result usable, no invented facts.
- Report counts for both arms: how often the skill triggered, and how many checks passed, such as "2 of 3 with, 0 of 3 without". Small samples show direction only, so say how many runs there were.
- Drop a check that passes in both arms. It does not measure the skill.
- Grade the result, not the exact path to it. Read some transcripts, because a grader can be wrong.
- Do not score writing quality with a number. Describe the problem instead.
- Prefer a check done by code. For judgment, use a fresh reviewer who gets the skill and the task but not the expected answer.

## Fix the cause

| Observed | Likely change |
| --- | --- |
| Skill not discovered | Name it after its task, then put the user's own words in the description |
| Triggers on a neighbor | Narrow the description and name the neighbor |
| Loads, then does the wrong thing | Clarify the first decision and the condition for each reference |
| Breaks a known rule under pressure | State the rule, the usual excuse, and when to stop |
| Result has the wrong shape or a missing part | Give a template or a required field |
| Right action depends on context | Branch on something observable |
| Loads too much | Split by condition, or merge files that always load together |
| Differs between runs | Give one default instead of options |
| Ignored | Remove competing rules, and move the rule next to the decision |
| Baseline already passes | Remove the rule or the skill |

Change one thing, then repeat the scenario that failed, one near miss, and one neighboring scenario. Keep rejected changes with their counts, so nobody tries them again.

The skill is ready when it beats its baseline, near misses stay out, no important result varies between runs, and it works without the research folder. Report the method, the counts, and what was not tested.
