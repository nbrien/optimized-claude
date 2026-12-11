<div align="center">

# Optimized Claude

### Build smarter. Burn fewer tokens.

Evidence-first development workflows for Claude Code.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/nbrien/optimized-claude?include_prereleases)](https://github.com/nbrien/optimized-claude/releases)
[![Skills](https://img.shields.io/badge/skills-10-2563eb)](#skill-library)
[![Agents](https://img.shields.io/badge/agents-5-2563eb)](#model-strategy)

[Install](#quick-start) · [Workflow](#the-development-cycle) · [Security](SECURITY.md) · [Contribute](CONTRIBUTING.md)

</div>

> **Preview release.** This is an independent community project, not an Anthropic or Spotify product. Runtime validation and real-world performance benchmarks are still pending. No guaranteed token or cost savings.

## Why Optimized Claude?

Large codebases, repeated reads and verbose tool output can crowd out the context needed for actual engineering. Optimized Claude provides reusable, explicitly invoked workflows to search selectively, delegate independent research, verify evidence, retain concise test results and resume work from durable specifications.

- **Native:** 10 skills and 5 focused subagents; no additional gateway or service.
- **Selective:** use inexpensive discovery agents when worthwhile, not for every task.
- **Evidence-first:** findings reference real source, tests retain their exit status, and high-risk decisions remain with the lead.
- **Safe defaults:** no automatic hooks, telemetry exporter or permission overrides.

## Quick start

In an existing Claude Code session:

```text
/plugin marketplace add nbrien/optimized-claude
/plugin install optimized-claude@optimized-claude
```

Reload if prompted, then try a read-only investigation:

```text
/optimized-claude:bulk-read Where is authentication enforced?
```

Or coordinate a complete task:

```text
/optimized-claude:dev-cycle Fix the failing portfolio calculation tests
```

Choose user or project installation scope as appropriate. For an isolated trial of a reviewed version, use a tagged checkout and the local plugin directory; see [installation and rollout](docs/installation.md).

## The development cycle

```mermaid
flowchart LR
 A[Ticket] --> B[Discover]
 B --> C[Design]
 C --> D[Implement]
 D --> E[Test]
 E --> F[Review]
 F --> G[Handoff]
 E -->|Failure| D
```

### Skill library

| Command (prefix with /optimized-claude:) | Use it for |
| --- | --- |
| dev-cycle | Coordinate a complete development task |
| bulk-read | Investigate large codebases without flooding lead context |
| implementation-plan | Design a minimal safe implementation |
| openspec-handoff | Preserve requirements and decisions in project specifications |
| test-triage | Diagnose test failures with compact evidence |
| ci-log-triage | Investigate large CI logs efficiently |
| review-diff | Independently review changed code |
| context-handoff | Resume a development task with fresh context |
| context-audit | Identify avoidable token consumption |
| benchmark | Compare optimized and baseline development workflows |

### Model strategy

| Agent | Model alias | Responsibility |
| --- | --- | --- |
| code-explorer | haiku | Read-only targeted code discovery |
| log-analyst | haiku | Read-only CI and runtime log diagnosis |
| test-analyst | haiku | Read-only test failure investigation |
| implementation-worker | sonnet | Implement a narrowly scoped, independently verifiable change |
| reviewer | sonnet | Read-only review of supplied diff evidence and related source |

Model aliases depend on provider availability and organizational policy. For simple tasks, skip delegation entirely. For security, architecture and risky migrations, retain strong lead-model reasoning. Read-only agents omit shell and write tools; this is not a security sandbox.

## Optional log utility

From a clone of this repository, use Node.js 20+ to inspect a **sanitized local** log without returning all of it to a model:

```bash
node tools/summarize-log.mjs /path/to/sanitized-test.log 60
```

The utility bounds displayed lines and characters, reports original line numbers, and makes no claim about test success. It does not upload data or invoke a model. It is optional and not an automatic hook.

## Measure what matters

Compare matched real tasks on baseline vs optimized workflows. Measure total usage across all agents, cost, elapsed time and quality, not just lead context size. See [benchmark methodology](docs/benchmarking.md) and the empty [results schema](benchmarks/results.csv). No fabricated results.

## Enterprise rollout

Start with reviewed versions and approved model providers. Follow your organization's permission and data-handling policy. Review the [security model](SECURITY.md), [installation guide](docs/installation.md) and [validation checklist](docs/validation.md). Do not use this preview as a production certification.

## Contributing

Issues, reproducible benchmarks and small improvements are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please never attach private code, secrets or unsanitized logs.

## Credits

Inspired by [Spotify's Shunt](https://github.com/spotify/portal-ai-plugins) and built on [Claude Code plugins](https://code.claude.com/docs/en/plugins). Spotify's reported savings for specific workloads do not establish equivalent results for this toolkit.

MIT license.
