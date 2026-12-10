# Optimized Claude

**Build smarter. Burn fewer tokens.**

A native Claude Code toolkit for the entire development cycle: targeted discovery, bounded delegation, lean test output, durable specifications and independent review. No gateway, new API keys or external service.

> v0.1.0: enterprise-oriented pilot, not a production-certified release. No guaranteed savings.

## Quick start

Inside Claude Code, with Git access to this private repository:

```text
/plugin marketplace add nbrien/optimized-claude
/plugin install optimized-claude@optimized-claude
```

Reload if prompted. Try:

```text
/optimized-claude:dev-cycle Fix the failing portfolio calculation
```

Local trial: clone this repository and run `claude --plugin-dir /absolute/path/to/optimized-claude/plugins/optimized-claude` from your project. See [installation](docs/installation.md).

## The workflow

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

## What's included

- `/optimized-claude:dev-cycle` — Coordinate a complete development task.
- `/optimized-claude:bulk-read` — Investigate large codebases without flooding lead context.
- `/optimized-claude:implementation-plan` — Design a minimal safe implementation.
- `/optimized-claude:openspec-handoff` — Preserve requirements and decisions in project specifications.
- `/optimized-claude:test-triage` — Diagnose test failures with compact evidence.
- `/optimized-claude:ci-log-triage` — Investigate large CI logs efficiently.
- `/optimized-claude:review-diff` — Independently review changed code.
- `/optimized-claude:context-handoff` — Resume a development task with fresh context.
- `/optimized-claude:context-audit` — Identify avoidable token consumption.
- `/optimized-claude:benchmark` — Compare optimized and baseline development workflows.

Five scoped agents: Haiku code-explorer, log-analyst and test-analyst; Sonnet implementation-worker and reviewer. Model availability depends on provider and organization settings. Keep complex design with the lead agent; do not delegate trivial tasks automatically.

## Why this works

Search before reading. Use separate agent contexts for independent noisy research, verify critical evidence, preserve decisions in durable artifacts and avoid replaying conversations. Native agents still consume tokens; lower primary context is not necessarily lower total cost. Prefer deterministic commands to model calls. Never trade correctness for savings.

## Enterprise adoption

No active hooks, permission bypasses, telemetry collector, external integrations or automatic commits. Read-only agents omit shell/write tools. Skills are manually invoked to limit context overhead. Review and pin approved revisions, enforce data policy outside prompts, and benchmark quality before broad rollout.

[Security](SECURITY.md) · [Installation](docs/installation.md) · [Benchmarking](docs/benchmarking.md) · [Validation](docs/validation.md) · [Launch plan](docs/launch.md)

## Credits

Inspired by [Spotify's Shunt](https://github.com/spotify/portal-ai-plugins). Built on [Claude Code plugins](https://code.claude.com/docs/en/plugins). Spotify's bulk-read results are not evidence of equivalent end-to-end savings here. Independent project; not affiliated with Anthropic or Spotify.
