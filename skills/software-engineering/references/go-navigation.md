# Go semantic navigation

Use this guidance when tracing Go symbols, changing public signatures or renaming code. Inspect the module, workspace, build tags and target platforms first.

- Use text search to locate candidates. When available, use the editor's Go language server or gopls for definitions, implementations, references and diagnostics. Check the resolved type and method set before changing an interface or receiver.
- Before renaming, inspect references and public consumers. Review the proposed edits and check generated code, reflection, configuration and external callers separately. Regenerate outputs through the project's generator when required.
- References depend on the build configuration used for the query. Check relevant platform files and build tags separately when the change spans builds. Static call hierarchies can miss dynamic dispatch and function values.
- After an edit, inspect diagnostics in affected packages and use the repository's appropriate build or verification workflow. If language tooling is unavailable, use source inspection and report any uncertainty about callers.
- For a dependency change or a requested vulnerability assessment, consider govulncheck under the applicable build configuration. Review reachability and tool limitations before prioritizing findings. A clean result does not establish the absence of all vulnerabilities.
