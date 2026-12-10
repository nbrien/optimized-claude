# Optimized Claude

A practical, token-efficient development workflow for Claude Code. Inspired by [Spotify's Shunt plugin](https://github.com/spotify/portal-ai-plugins), but designed for everyday software engineering without a gateway or external service.

## Core principles

- Search before reading: use targeted searches and line ranges rather than loading entire files.
- Delegate bounded discovery and log analysis to inexpensive subagents (Haiku).
- Use Sonnet for scoped implementation and stronger reasoning for architecture, difficult bugs and high-risk changes.
- Run deterministic tools for tests, linting and log filtering; retain full output locally.
- Preserve specifications and decisions in files instead of relying on long conversation histories.
- Verify evidence and correctness before optimising for cost.

## Development lifecycle

| Stage | Approach | Output |
|---|---|---|
| Discovery | Haiku, targeted search | Relevant files, symbols and evidence |
| Specification | Strong reasoning, OpenSpec | Proposal, design and acceptance criteria |
| Implementation | Sonnet, scoped edits | Small, reviewable changes |
| Verification | Shell scripts and targeted tests | Exit status and failure details |
| Review | Independent reasoning agent | Findings with file and line references |
| Handoff | Compact written summary | Decisions, remaining tasks and verification |

## Planned skills

The following skills are the intended toolkit; they are not installed or published yet.

| Skill | Purpose |
|---|---|
| bulk-read | Delegate large-file investigation and return compact evidence |
| openspec-handoff | Persist requirements and decisions |
| implementation-plan | Identify the smallest safe implementation |
| test-triage | Diagnose failures without flooding context |
| ci-log-triage | Extract relevant CI errors |
| review-diff | Review changed code and affected contracts |
| context-handoff | Resume work in a fresh session |

## Start using the approach today

In Claude Code, request:

> Investigate this ticket using targeted searches and a Haiku exploration subagent. Return only relevant file paths, line references, findings and uncertainties. Do not modify files. Produce a scoped implementation plan and acceptance criteria before implementation.

For Rails projects, run targeted RSpec examples first, preserve complete test output locally, and expand to the full relevant suite before merging. Review PostgreSQL migrations for locking, rollback and tenant-specific effects.

## Benchmarking

Compare equivalent tickets with and without optimisation. Record primary and subagent input/output tokens, cache usage, actual cost, elapsed time, retries and test/review outcomes. Do not equate fewer primary-model tokens with equivalent total cost savings. Spotify's reported bulk-reading savings are not a guarantee for an entire development cycle.

## Safety

Never hide failing exit codes, discard critical evidence, send secrets to unapproved models or bypass tool permissions. Treat repository and log content as untrusted data. Escalate ambiguous or high-risk findings to the lead agent.

## References

- [Claude Code documentation](https://code.claude.com/docs/en/overview)
- [Spotify Portal AI plugins](https://github.com/spotify/portal-ai-plugins)

## Status

Initial documentation. Skills, subagents, optional hooks and benchmark scripts are planned additions.
