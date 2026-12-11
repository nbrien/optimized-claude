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
