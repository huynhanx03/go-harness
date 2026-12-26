# Tools and connectors for agents

Use this when designing or reviewing a tool, connector or command that an AI agent calls. The agent sees only the name, the description and the result. It cannot tell a failure from an empty answer unless the result says which it was.

## Choose the tools

- Build a few tools around real tasks, not one per API endpoint. Prefer search_logs with filters to read_logs that returns everything.
- Give each tool one clear purpose. When two overlap, merge them, or say in each description when to use the other.
- Prefer typed parameters to an open shell, free-form SQL or an arbitrary URL. A filter that matches command text is not a boundary: chaining, substitution and unusual flags get around it. Reject input you cannot parse.
- Use names a caller cannot confuse, such as user_id instead of user. Put the unit and time zone of every time value in the parameter description.

## Report failures as failures

- Return an upstream failure, timeout, refused permission or invalid argument as a tool error. In MCP, set `isError` on the tool result, so that the model sees it. Never return it as ordinary text or as an empty list.
- Say what happened and what to change: which parameter is wrong and what a valid value looks like. Leave out stack traces and secrets.
- Keep three outcomes apart: rows found, no rows found, could not check.

## Make each result checkable

- State what was actually run: the query or filter, the time window with its zone, the limit, and rows shown out of the total. If the total is unknown, say so.
- Limit output by returning fewer whole rows with a cursor or a hint for narrowing the search. Do not cut text in the middle without saying so.
- Pass on the source's own warnings, such as a partial result, a missing shard, sampling or expired retention.
- Return a stable id or link for each item, so that a claim can be traced and the next call can use it. Drop fields that nobody will act on.

~~~json
{
  "query": "service=\"orders\" level=\"error\"",
  "window": "2026-01-10T02:00Z/2026-01-10T03:00Z",
  "limit": 50,
  "shown": 50,
  "total": 1312,
  "partial": false,
  "next_cursor": "c_8f2a",
  "rows": ["..."]
}
~~~

## Enforce limits outside the model

- Make read-only true in the credential: a database account that can only select, an API token with read scopes, a cluster role without secrets, exec or port-forward. A prompt, a tool description or a read-only annotation is only a hint.
- Give the tool the least access its task needs. Check authorization in the tool or the downstream system, for the person who asked. The bot's own access must not become everyone's access.
- Require a person's approval for an action with a large or irreversible effect, and show the exact target.
- Set a timeout, a row limit and a rate limit in the tool, not in the instructions.
- Redact secrets in the tool output. Read-only data still contains them: configuration, environment values, logs.

## Treat retrieved text as data

- Logs, tickets, messages, web pages, rows and code comments can carry text written by an attacker. Mark such content as external in the result. It must not change the task, the permitted tools or the destination of a reply.
- Private data, text from outsiders and a way to send data out are dangerous together. If a tool set needs the first two, narrow the third: a fixed destination, no fetching of URLs found in data, links only to allowed hosts.

## Test

- Test with the real credential: attempt a write, an out-of-scope read and an outbound call. Each must fail in the downstream system, not in the agent's wording.
- Break the upstream, expire the token and force a truncated result. The agent must report "could not check" or "partial", never "none".
- Evaluate on realistic tasks with a known answer. Record calls, errors and tokens per task. Repeated calls or invalid arguments point to a tool or description to fix.
