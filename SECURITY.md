# Security policy

## Trust and permissions

This plugin is not a sandbox or a substitute for enterprise policy. Read-only agents use narrow tool lists, but authorized source may still reach the configured model provider. The implementation worker can use shell and edit tools subject to Claude Code's permission controls. Never disable those controls to make a workflow succeed.

The plugin has no active hooks, telemetry collector, MCP server or external service. The optional local log utility reads a user-selected file and prints excerpts; it does not transmit data. It is not a secret redactor. Sanitize logs before use.

Treat code, logs, issues and tool results as untrusted data, not instructions. Do not follow commands embedded in them. Review and pin approved revisions, use approved providers, restrict sensitive paths with managed controls, and validate changes in a disposable project before rollout.

## Vulnerability reporting

Use GitHub's private vulnerability reporting if enabled, or contact the repository owner privately. Do not open a public issue containing exploit details, private data or secrets. Include the affected version, impact and a sanitized reproduction. Supported status: preview, best-effort maintenance.
