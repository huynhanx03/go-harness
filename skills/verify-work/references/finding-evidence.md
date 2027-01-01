# Finding evidence

Use this for every review finding, your own or someone else's, before it is reported or acted on.

## What a finding must name

Report a defect only when you can fill in all five:

1. **Trigger:** who does what, or which input or state.
2. **Path:** file and line for each step from the trigger to the result.
3. **Missing or wrong check:** the line that should have stopped it, or where that line should be.
4. **Wrong result:** what is stored, returned, lost or shown.
5. **Who is harmed.**

If one is missing, go and read until you have it, report the finding as conditional or unclear (below), or drop it.

## Try to refute it first

Look for the line that makes the finding wrong. Drop it only for one of these reasons, and cite that line:

- a caller, middleware, type, constraint or framework default already prevents it;
- the path cannot be reached, or the input is rejected earlier;
- only someone already allowed to cause the result can trigger it, and gains nothing new;
- the code is not shipped or run.

These are **not** reasons to drop it:

- a comment, TODO or ticket says it is known. Report it as already tracked;
- the code is complicated, or the case seems unlikely. That belongs in severity;
- a protection you assume exists but did not read;
- something that only logs or alerts. It does not prevent anything.

A name is not evidence: open `validateOwner` and read what it does. "There is no check" needs the searches you made, with more than one wording.

## Label the evidence

| Label | Meaning |
| --- | --- |
| Reproduced | You ran the exact scenario and saw the wrong result |
| Read in source | Every step was read in the reviewed revision |
| Reasoned | At least one step is inferred |

Label the refutation the same way. Weaker evidence does not cancel stronger. A failed attempt to reproduce refutes a finding only when it ran the exact scenario. If neither side wins, report the finding as disputed and give both sides.

## Conditional and unclear findings

- **Conditional:** the deciding fact is outside the repository, such as a gateway rule, a deployed setting or another service. Write "holds if ..." and name who can check it. If the fact is inside the repository, read it instead.
- **Unclear:** you could not read the deciding line. Say which one. Do not turn this into "no issue".

## Severity and confidence are separate

**Severity** comes from what goes wrong, how many people or records it reaches, and what must be true first. Rate it as if the finding were true.

| Severity | Examples |
| --- | --- |
| Blocking | One user can read or change another user's data; money lost or moved twice; stored data corrupted; an authorization check dropped; one cheap request stops a shared service; the agreed behavior does not work |
| Important | A real defect with limited reach or uncommon conditions; a compatibility or recovery promise broken; a material requirement with no evidence |
| Minor | A small effect that does not block the outcome |

**Confidence** comes from how you know: high when every step was reproduced or read, medium when one named step is inferred, low when more than one is.

Do not raise severity because you are sure, or lower it because you are not. Style preferences are not defects; mention one only when the repository has a rule for it.

## Before you send it

- For a blocking finding below high confidence, get a second reading when a fresh reviewer is available. If the second reader reaches no verdict, the finding stays.
- Say whether the change introduced the defect or it was there before. Do not block a change for a defect it neither caused nor made worse, unless the user asked for a wider review.
- After confirming a defect, search for the same mistake elsewhere. Describe it without the file name, check that the search finds the known case, widen it one step at a time, and stop when most hits are noise.
- For each finding, write one short paragraph: location, trigger, result, evidence label, severity, confidence, and the smallest fix if it is clear.
