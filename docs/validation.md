# Validation

## Repository checks

From the repository root, with Node.js 20+:

```bash
node tools/validate.mjs
node --test tests/*.test.mjs
```

These tests inspect the expected manifest layout, frontmatter conventions, model/tool defaults, sample settings and bounded log helper. They do not establish runtime compatibility or security.

## Runtime smoke test (required before broad rollout)

- Use the installed Claude Code CLI to run claude plugin validate . and claude plugin validate plugins/optimized-claude.
- Start Claude Code in a disposable project with --plugin-dir pointing to the plugin root; check /plugin and /agents.
- Invoke /optimized-claude:bulk-read and confirm evidence references actual files; verify the installed agent name and model.
- Invoke a plan, review and handoff on a small synthetic change. Verify read-only agents cannot mutate files and that all edits require applicable authorization.
- Verify marketplace install, update, disable and uninstall in the intended scope.
- Run matched baseline and optimized tasks and compare quality and total usage.

Record the tested CLI version, OS, commit, model provider and actual outcomes. No live Claude Code runtime test or performance benchmark is claimed for the initial release.

## Codex runtime smoke test (required before claiming live compatibility)

- Register the marketplace using codex plugin marketplace add nbrien/optimized-claude from a reviewed ref; confirm it with marketplace list.
- In a disposable project, install the plugin or use standalone skill folders as described in [Codex installation](codex.md). Confirm all ten skills via $ or /skills, and verify manual invocation metadata.
- Install optional TOML agents separately and confirm their names can be selected. Verify built-in fallback when not installed. Confirm read-only parent permissions prevent mutations and workspace-write mode is used only for authorized edits.
- Exercise discovery, a scoped edit, tests, independent review and handoff; record client, version, model and actual results.
- Test update/disable/uninstall. Measure total usage and quality across all agents.

CI validates the file layout and configuration, not actual model behavior.
