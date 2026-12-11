# Codex installation and rollout

Optimized Codex is a native Codex skills plugin distributed from the same GitHub repository as Optimized Claude. The 0.2.0 manifests on main are an unreleased preview; v0.01 predates Codex support. Use a reviewed commit until a new release is tagged.

## Option 1 — marketplace (recommended)

With a supported Codex CLI, run in your terminal:

```bash
codex plugin marketplace add nbrien/optimized-claude
codex plugin marketplace list
```

Restart the ChatGPT desktop app, open Plugins Directory, select the Optimized Claude & Codex marketplace, and install Optimized Codex. For a supported local CLI, enable the plugin in your trusted project's .codex/config.toml or personal config by merging:

```toml
[plugins."optimized-codex@optimized-claude"]
enabled = true
```

Restart Codex and type $ or use /skills to select bulk-read or dev-cycle. Plugin skills may appear with a namespace in the selector; use the actual displayed name. The marketplace CLI commands register a catalog; they are not a claim that a universal public directory listing exists. If your client cannot load local-marketplace plugins, use the standalone method below.

For controlled distribution, use codex plugin marketplace add nbrien/optimized-claude --ref <reviewed-commit-or-tag> with your actual approved ref, not the literal placeholder. The original v0.01 does not contain Codex.

## Option 2 — standalone skills (CLI, IDE, local desktop)

Clone the repository, inspect the files and select the reviewed revision. Copy the ten directories from plugins/optimized-codex/skills/ into the target location:

| Scope | Location |
| --- | --- |
| All your projects | ~/.agents/skills/ |
| One Git project | PROJECT/.agents/skills/ |

Create the destination if needed. Copy each complete skill directory, including agents/openai.yaml, and do not overwrite existing names without review. Do not install both copies in the same scope: duplicate skill names can appear in selectors. Restart Codex if not immediately visible.

Example prompt after standalone installation:

```text
$bulk-read Where is authentication enforced?
```

Or:

```text
$dev-cycle Fix the failing portfolio calculation tests
```

All ten skills use explicit invocation by default. Their metadata instructs Codex not to invoke them implicitly.

## Optional custom subagents

The five TOML files in examples/codex/agents/ are **not automatically installed by the skills plugin**. Review and copy them into ~/.codex/agents/ for personal use or PROJECT/.codex/agents/ for a trusted project, preserving existing files. Restart the client if necessary. Ask Codex to delegate to optimized_code_explorer, optimized_log_analyst, optimized_test_analyst, optimized_implementation_worker or optimized_reviewer. Skills fall back to built-in explorer/worker or direct work when custom agents are unavailable.

By default these agents inherit the model and reasoning settings from Codex's spawn/default/parent resolution. This deliberately avoids hard-coded model IDs that may be unavailable in a subscription, provider or IDE client. To tune cost, select an approved smaller model for discovery and log triage using model and model_reasoning_effort in the corresponding custom agent file; keep strong reasoning for ambiguous changes and security review. Test actual model support. Consider the example concurrency cap in examples/codex/config.toml only after review.

Important: custom Codex agents inherit parent permissions. Read-only role instructions are behavioral guidance, not a read-only sandbox. Set read-only permissions on the parent session for read-only work; use approved workspace-write permissions for implementation. Never use permission bypass modes to optimize token usage.

## Update and rollback

Review changes before upgrading. Use codex plugin marketplace upgrade optimized-claude to refresh the catalog; reinstall or refresh the plugin through the client as needed. Set enabled = false in the relevant plugin config or disable/uninstall it in the Plugins Directory. Remove the registered catalog with codex plugin marketplace remove optimized-claude if no longer needed. For standalone skills and agents remove only the files you installed; preserve unrelated configuration and project changes.

## Shared tooling and measurement

The Node.js log summary utility is optional, run from a reviewed repository clone; it is not an automatically installed executable. Follow the same benchmarking and security guidance as Claude Code. Parallel agents may increase total tokens; do not equate lead context reduction with total savings.

## Official references

- [Codex skills](https://developers.openai.com/codex/skills)
- [Codex subagents](https://developers.openai.com/codex/subagents)
- [Plugin packaging and marketplaces](https://developers.openai.com/plugins/build/plugins)

This integration has static repository checks, not a verified live Codex installation or measured savings. See [validation](validation.md).
