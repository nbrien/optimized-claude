# Install and roll out

Use /plugin marketplace add nbrien/optimized-claude and /plugin install optimized-claude@optimized-claude in Claude Code. Private GitHub access is required. Select user or project scope in the plugin manager as appropriate. Reload if prompted. Check /plugin and /agents; use /doctor for troubleshooting.

For a local pilot clone the repo and run claude --plugin-dir /absolute/path/to/optimized-claude/plugins/optimized-claude from your project. Manual alternative: copy reviewed skills and agents into ~/.claude/skills and ~/.claude/agents (global) or .claude/skills and .claude/agents (project), without overwriting existing configuration. Manual skills omit the plugin namespace.

Update via the plugin manager; disable or uninstall to roll back. Pin approved revisions through your distribution process; do not deploy unreviewed main automatically. Uninstall does not revert project edits. Verify settings, permissions, private repository access and model availability in a pilot.

See https://code.claude.com/docs/en/plugin-marketplaces and https://code.claude.com/docs/en/settings.
