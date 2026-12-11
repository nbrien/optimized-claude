# Claude Code installation and rollout

For OpenAI Codex, see the [Codex installation guide](codex.md).

## Requirements

A supported Claude Code CLI installation, authorized model access, and Git connectivity. The core plugin has no additional runtime dependency. Node.js 20+ is optional for the repository's log utility and static checks. Respect enterprise restrictions on marketplaces and external providers.

## Install from the public marketplace

Inside Claude Code:

```text
/plugin marketplace add nbrien/optimized-claude
/plugin install optimized-claude@optimized-claude
```

Choose user or project scope in the plugin manager, reload if requested, and inspect /plugin and /agents. Verify the first skill with /optimized-claude:bulk-read Where is the application's entry point?

## Try a reviewed release locally

From your shell:

```bash
git clone --branch v0.01 --depth 1 https://github.com/nbrien/optimized-claude.git
cd /path/to/your/project
claude --plugin-dir /absolute/path/to/optimized-claude/plugins/optimized-claude
```

v0.01 is the original preview (manifest version 0.1.0); the latest main branch may contain unreleased changes. Substitute a reviewed tag or commit for subsequent pilots. Do not overwrite the original release tag. To validate a clone before loading:

```bash
claude plugin validate /absolute/path/to/optimized-claude
claude plugin validate /absolute/path/to/optimized-claude/plugins/optimized-claude
```

## Shared project settings

Merge the example in examples/project-settings.json into the consuming project's .claude/settings.json after review. This example follows marketplace updates and is not a version pin. For controlled rollout, distribute a reviewed commit through your approved marketplace process or use a checked-out plugin directory. Existing managed restrictions still apply.

## Optional log utility (main)

From a clone containing tools/summarize-log.mjs, run:

```bash
node tools/summarize-log.mjs /path/to/sanitized.log 60
```

Sanitize the log first using approved tools. Preserve the original test/build exit status independently; the utility's exit code indicates whether it read the log, not whether tests passed. Output may still contain sensitive data. The utility is not installed as an executable by the plugin.

## Manual alternative

Copy reviewed skills and agents into ~/.claude/skills and ~/.claude/agents (user scope) or .claude/skills and .claude/agents (project scope). Merge, never overwrite blindly. Manual skills omit the plugin namespace. Agent references in the skills should use the actual registered name, with or without the namespace.

## Update and rollback

Use /plugin to review, update, disable or uninstall. Reload as directed. Check the installed version after an update. Uninstalling does not undo previous edits to your project. If models or agents are unavailable, use targeted reads and your approved lead model; do not circumvent policy.

For troubleshooting run claude doctor from your shell or /doctor in Claude Code. See the official [plugin commands](https://code.claude.com/docs/en/plugins/cli-reference) and [settings](https://code.claude.com/docs/en/settings).
