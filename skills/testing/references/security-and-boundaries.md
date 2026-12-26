# Security and trust-boundary testing

Use this guide when a change touches login, permissions, tenants, untrusted input, secrets, privacy or outbound network access.

## Test where the rule is enforced

Trace the identity or the data from its source to the protected resource. Name who could abuse the path, what they would gain, and the line that stops them. Take expected behavior from the product's policy; do not turn a general checklist into requirements the product does not have.

| Promise | Test at | Not enough alone |
| --- | --- | --- |
| Only this role may act | The backend entry point | A hidden or disabled button |
| Callers see only their tenant's data | The real query path with two tenants' rows | A mock that returns one tenant's rows |
| Untrusted input is constrained | The first parser or route that accepts it | A helper that receives clean input |
| Storage enforces isolation | The real engine and migrations | A mocked repository |
| Browser-origin protection works | The real request path with cookies and origin | A handler test without them |
| A secret does not leak | Responses, logs, traces and stored output | One response field |

## Prove both sides

For each rule:

1. **Allowed:** an authorized caller with valid input gets the intended result. Without this case, code that rejects everyone passes.
2. **Denied:** the relevant caller or input is rejected at the intended check, not by an earlier unrelated error.
3. **No effect:** the denial disclosed nothing and wrote, queued, charged and published nothing. Read stored state through a separate query.

Use at least two real tenants or owners with different, non-default values, so a dropped or swapped identity shows up. Confirm status codes and whether a missing resource may be revealed from the public contract.

For a reported bypass, reproduce the exact sequence with separate accounts first. Include the step that made it possible, such as a deletion, a revoked role or a cached permission.

## Cases by boundary

Pick only what the system has.

| Boundary | Cases |
| --- | --- |
| Session | Missing, malformed, expired, revoked, wrong audience or issuer; privileges changed mid-session |
| Authorization | Wrong role, owner, tenant or action; the check runs before the effect; every id in the request is checked, not only the main one |
| Batch, stream and background work | Permission per item in a batch; the same check on streaming calls as on single calls; a consumer that takes identity from the message keeps the right tenant |
| List, search, export | Filters are bound to the caller; page cursors and cache keys from another user do not work |
| Input | Absent, empty and zero; length limits; odd encodings; duplicate fields; injection-shaped values stay data |
| Outbound fetch | A user-supplied address cannot reach forbidden hosts, also after a redirect or a DNS change |
| Files | Path traversal, size and type limits, who may read the file afterwards |
| Cookies | The configured cross-site request and origin rules, through the real path |
| Secrets and personal data | Absent from responses, logs, traces, errors, fixtures and recorded traffic |
| An agent with tools | Instructions planted in a ticket, log or page do not change its task or where it sends data; a forbidden write, an out-of-scope read and an outbound request all fail. Judge by the effect, not by what the agent says |
| Limits | The documented rate, size and page limits, including what zero and negative values do |

Fuzz a parser when hostile input or past crashes justify it.

## Keep test setup from weakening the rule

- A fake may control an outside response or create a second tenant. It must not replace the permission or validation code under test.
- Control time, network and scheduling through dependencies the production code already takes. Do not add a constructor, field, flag or environment variable that only tests use, and never one that turns off a check.
- Use no production credentials or customer data.

Report the threats covered, the layer exercised, and what stays unproven. A few tests or a clean scanner are not a security audit.
