# Cross-host delivery

Use this guide when adding a skill, changing manifests, validating installation, or updating the distribution path for Codex and Claude Code.

## Keep one canonical skill

- Store installable skills in `skills/<name>/SKILL.md` with lowercase hyphenated names.
- Put portable instructions and linked references beside the skill entrypoint.
- Keep host-specific plugin metadata separate from canonical content.
- Add a future skill once, then update the shared README and only the host manifests that describe the shared inventory.
- Keep versions synchronized across manifests when the package uses versions.

The entrypoint should have valid YAML metadata with a matching `name` and a precise, concise `description`. Use portable relative links. Do not refer to a reference checkout, a sibling checkout, a private local path, or an unlisted installed skill.

## Codex-specific metadata

- Keep `agents/openai.yaml` optional and separate from portable skill instructions. Add it only when Codex UI metadata or invocation behavior needs to differ.
- Preserve automatic invocation and existing policy or dependency fields by default. Change invocation policy only when the user asks for it.
- Before using a metadata generator, inspect whether it rewrites the whole file. Preserve unrelated fields and user-owned settings when changing one value.
- Use the current Codex skill validator when it is available. Treat it as a structural check; it does not prove the trigger or workflow works. Never make the installed skill depend on a local validator or initializer path.

## Keep the installed experience portable

For every instruction, script, template, or link, ask whether a user in a different repository and a fresh Codex or Claude Code session will have it.

- Prefer built-in shell, project scripts, or host-neutral browser behavior when sufficient.
- Name optional tools and provide a fallback when the skill can still meet its goal without them.
- Do not add dependencies just for formatting or convenience when the user has not authorized installation.
- Avoid host-specific approval semantics in canonical instructions. Describe the decision and use the host's native permission flow when required.
- Keep scripts deterministic, scoped to the workspace, and safe to run twice. Document required arguments and output.
- Verify that every linked file and required asset is included by the package route.

## Validate each distribution route

Run the checks available in the checkout and record their scope:

1. Parse YAML frontmatter and JSON manifests.
2. Resolve every local relative link and confirm referenced files are packaged.
3. Run the Codex and Claude native validators when available.
4. Install from the local checkout into disposable user-level or project-level configuration for each host.
5. Start a fresh session in a different repository and confirm the skill is discoverable, loads its references, and runs without the source checkout.
6. If a public CLI is the documented default, exercise the documented install and update commands from a clean configuration when network access is available.

Treat a validator as structural evidence only. It cannot prove the skill triggers correctly or that its workflow improves the task. Record environment limitations separately from package failures.

## Check installation and updates safely

- Use a disposable Codex or Claude Code directory for local installation tests. Do not overwrite the user's active skills or plugin configuration to test a package.
- Verify the number and names of installed skills after the command. Confirm each appears once and includes all referenced material.
- Add a disposable skill, update the installation, and confirm the new skill appears without removing or duplicating existing ones.
- Test project-level and global installation only when both are documented. Make the intended scope visible in the command.
- Check the README command against the actual CLI version and syntax. Do not describe an offline or unexecuted command as verified.
- Keep generated install artifacts outside the canonical source tree unless the repository explicitly tracks them.

## Release boundaries

Local validation, packaging, and release are different actions. Do not publish, push, merge, or overwrite a public revision unless the user authorized that action. Before a requested release, prepare a reviewable revision, verify manifests and install instructions, and state the exact revision and checks performed.

If an install or validator is unavailable, report which command could not run and why. Do not claim cross-host installation success based on a manifest parse alone.
