# Cross-host delivery

Use this when adding, renaming or removing a skill, changing a manifest, or checking installation in Codex and Claude Code. Host behavior changes often, so confirm a versioned statement below against the installed CLI or its documentation.

## One source for both hosts

- Skills live in `skills/<name>/`. Both hosts load that folder. Keep host-specific metadata outside `SKILL.md`.
- When the inventory changes, update README, the manifests that describe it, and every skill that mentions the name.
- Prefer built-in shell and project scripts. Name an optional tool together with what to do without it. Add no dependency for convenience.

## How each host finds a skill

- **Codex CLI 0.176.0 and later:** the model first sees names and locations only. A user can restore descriptions with `omit_skill_descriptions = false` under `[features]` in `~/.codex/config.toml`. The name must therefore describe the task.
- **Claude Code:** the model sees names and descriptions within a shared size limit. When it overflows, the descriptions of rarely used skills are dropped first, so keep every description short.
- `agents/openai.yaml` is optional. Add it only for Codex display data, tool dependencies or invocation policy. Check whether a generator would overwrite existing fields.
- To allow only explicit use of a skill with side effects, set `disable-model-invocation: true` for Claude Code and `policy.allow_implicit_invocation: false` for Codex. The user must then type its name.

## Versions

- **Claude Code:** leave `version` out of both the plugin manifest and the marketplace entry when the package is installed from Git. Each commit then counts as a new version. A fixed version hides every later commit until someone raises it. The validator warns about the missing field, and its strict mode fails on it.
- **Codex:** the manifest requires `version`, `description` and `author.name`. Raise the version in each release, because the background refresh skips a package whose version has not changed.

## Unattended runs

- `claude -p` finds installed skills as an interactive session does.
- `claude --bare -p` skips discovery, and the model gets no skill list. Load the package with `--plugin-dir <path>` and start the prompt with `/<plugin>:<skill>`. Only the first skill named that way is loaded.
- With `--output-format stream-json --verbose`, check the `system/init` event. Fail the job when the plugin is missing from `plugins` or `plugin_errors` is present.

## Validate

1. Parse the frontmatter and manifests. Resolve every relative link.
2. Run the hosts' validators, for example `claude plugin validate <path>`. They check structure, not whether a skill triggers or helps.
3. If installation is authorized, install from the checkout into a disposable configuration for each host, never over the user's active one. Confirm that every skill appears once with its references, in a session started in another repository.
4. For behavior, `claude plugin eval <path>` (Claude Code 2.1.269 and later) runs the cases in `evals/` with and without the plugin. Pair its check that a skill was used with a check on the answer. Codex needs its own run.
5. Compare README commands with the installed CLI's help. Do not call a command verified if you did not run it.

Two install routes on one machine load every skill twice. Tell users to choose one.

Validation, packaging and release are separate actions. Do not publish, push or merge without a request. Report the revision tested and the checks that could not run.
