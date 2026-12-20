# Go security at trust boundaries

Use this guidance when a change accepts untrusted input, handles credentials or accesses protected resources. Apply the project's security policy and existing maintained libraries.

## Identity and access

- Authenticate credentials on the server. For signed tokens, validate the signature, allowed algorithms, issuer, audience and required time claims using the configured verifier.
- Authorize the specific action and resource, including tenant ownership, on every protected path. Derive identity from verified context. Trust forwarding headers only from configured proxies.
- Keep denial responses safe. Record required security events through the approved audit path with restricted fields. Do not log credentials or raw tokens.

## External input and resources

- Bound request bodies, decompressed data and other untrusted reads. Validate types, ranges and allowed values before using them. Select limits from the operation's contract.
- Bind SQL values and allowlist dynamic identifiers. Pass command arguments separately without invoking a shell. Validate options and paths according to the called program's rules.
- For user-controlled outbound URLs, prefer a destination allowlist. Enforce the policy on resolved addresses and every redirect, accounting for DNS changes and proxy behavior. Use the approved outbound client and network controls.
- Use html/template for HTML rendering of untrusted data. Avoid treating untrusted values as trusted template types. Restrict filesystem access to the intended root and account for symlinks.
- Use established cryptographic implementations and secret management. Keep keys out of source and diagnostics. Follow the existing rotation and failure policies.

## Review the boundary

- Check allowed and denied access, cross tenant access, malformed input and resource limits where relevant. For outbound requests, include redirects and disallowed resolved destinations.
- Check that failures do not expose private data in responses or logs. Report unresolved exposure with the affected path and evidence.
