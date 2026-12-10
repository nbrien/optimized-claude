# Pilot release checklist

- Validate plugin and marketplace manifests using the installed Claude Code CLI: claude plugin validate . and claude plugin validate plugins/optimized-claude.
- Load the plugin in a disposable project and confirm all ten skills and five agents.
- Verify model alias availability, tool restrictions, private Git authentication, update and rollback.
- Benchmark matched real tickets and check quality gates.
- Review source, prompts, data policy and licensing before publishing.
- Do not call this production-ready until the pilot passes. No live Claude Code tests have been performed by the authoring assistant.
