# Security and trust-boundary testing

Read this guide when a change touches authentication, authorization, tenant isolation, untrusted input, secrets, privacy, external network access, or another security boundary.

## Start with the threat and the enforcing boundary

Trace the data or identity from its source to the protected resource or side effect. Identify the actor, asset, trust boundary, enforcement point, and harm a plausible defect could cause. Use the repository's policy, API contract, and architecture to define expected behavior. Do not turn a general security checklist into requirements the product does not have.

Choose the boundary that actually enforces the promise:

| Promise | Useful boundary | Insufficient evidence by itself |
| --- | --- | --- |
| A role may perform an operation | Backend authorization policy or protected service entrypoint | A hidden or disabled UI control |
| A caller can access only its tenant's data | Backend query/use-case path with distinct principals and real tenant-owned records | A mock that returns only the caller's tenant |
| Untrusted input is parsed or constrained | The public parser, route, or adapter that first accepts it | A private helper with already-sanitized input |
| SQL or storage isolation is enforced | The supported database, migrations, and protected query path | A repository mock or permissive fake database |
| Browser-origin protection is enforced | The configured browser/session and request boundary | A handler test that omits cookies, origin, or CSRF state |
| A secret is not exposed | The actual response, logs, traces, and persisted output that could contain it | Checking only that the secret is not in one response field |

The highest useful layer is the one that can observe the security outcome with stable setup. Add lower-level tests only for distinct controls or logic that cannot be reached clearly above.

## Build positive and negative controls

For each security rule, include both sides when the contract permits them:

1. **Allowed control:** valid input and an authorized actor preserve the intended value and reach the permitted outcome.
2. **Denied case:** a relevant invalid, unauthenticated, unauthorized, wrong-owner, wrong-tenant, expired, or revoked case is rejected according to the contract.
3. **No-effect oracle:** denial does not disclose protected data, mutate durable state, enqueue work, charge, publish, or perform another forbidden effect.

A test that only proves rejection may pass if the implementation rejects everyone. Use distinct non-default principals, tenants, resources, and field values so dropped or swapped identity data cannot hide. Read durable state through a separate query or boundary when the promise concerns persistence.

Do not invent status codes, response wording, or existence-disclosure policy. Confirm these from the public contract. Assert exact messages only when callers depend on them.

## Derive cases from the actual attack surface

Select only cases that apply to the inspected system:

| Boundary | Risk-driven cases to consider |
| --- | --- |
| Identity and session | Missing, malformed, expired, revoked, wrong audience, or wrong issuer credentials; privilege changes; session invalidation |
| Authorization | Wrong role, owner, resource, tenant, or action; authorization before side effects; background jobs retaining the correct tenant context |
| Input parsing | Missing versus empty versus zero, malformed encodings, boundary lengths, Unicode normalization, duplicate fields, unsupported versions, and safe-value preservation |
| Database and query | Injection-shaped values remain data; filters are bound to the authenticated identity; constraints and transactions use the supported engine |
| Network fetches | If user-controlled URLs are fetched, test the actual host/IP/redirect policy and forbidden destinations at the layer that resolves and connects |
| Files and uploads | If paths or files are accepted, test traversal, canonicalization, size/type rules, storage ownership, and access after upload |
| Browser requests | If cookie-based browser auth is used, verify the configured CSRF, origin, cookie, and credential behavior through the real request path |
| Secrets and privacy | Ensure credentials and personal data are absent from responses, logs, traces, errors, fixtures, and recorded traffic where applicable |
| Abuse and resource limits | For exposed operations, test documented rate, size, pagination, and work limits without turning a functional test into an unmeasured load test |

Fuzz a parser or decoder when hostile input, complexity, unsafe memory behavior, or prior crash history justifies it and a meaningful oracle exists. A no-crash property is only the floor when valid inputs also have semantic requirements.

## Keep test controls from weakening the rule

- A fake may control an external response or create two distinct tenants; it must not bypass the authorization or validation logic under test.
- A test constructor or environment flag may control time, network responses, or scheduling. It must not disable authentication, tenant checks, input validation, rate limits, or business rules.
- Use real middleware, router, database, browser, or network behavior when that behavior is part of the claim. If the dependency is replaced, state what the test cannot prove.
- Do not use production credentials, customer data, destructive actions, or uncontrolled fault injection as ordinary test setup. Use isolated resources and approved, sanitized fixtures.
- Avoid asserting internal call choreography unless the interaction is itself a security contract. Prefer protected state, response, and side-effect evidence.

## Review the security oracle

Before accepting a test, name the plausible exploit or data exposure it should catch. Check whether the subject is the real production path, the allowed case remains allowed, the denied case reaches the intended guard, and the forbidden effect is observed through an independent boundary. For custom scanners, validators, policy checkers, and test helpers, use known-good and known-bad examples; add near misses when false positives are plausible.

Report the threat and surfaces assessed, the enforcement layer exercised, important allow/deny cases, durable or externally visible effects, dependency fidelity, unavailable evidence, and unresolved policy. Do not claim a general security audit from a few tests or a passing scanner alone.
