---
scope: project
---

# ADR 0013: Keep agent processes independent of a provider

- Status: Accepted
- Date of decision: 2026-12-20
- Evidence: requirement of the project owner; the first version of the
  dependency agents, whose work steps existed only in a Claude account
- Affected requirements: [NFR-010](../../requirements/quality.md#nfr-010),
  [NFR-009](../../requirements/quality.md#nfr-009)

## Context

[ADR 0011](0011-agent-processed-dependency-updates.md) and
[ADR 0012](0012-separate-agent-roles-for-dependency-updates.md) introduced
agents that process Dependabot pull requests. The rules were in the repository,
but the work steps and the report format were stored in a scheduled task of one
Claude account, and the developer role in a file format of Claude Code.

Such parts are not versioned or reviewed with the project, or have to be
rewritten for another provider. Models, prices and products change faster than
the process they perform.

## Decision

Describe processes performed by agents in provider-neutral files in the
repository. Use as few provider-specific artifacts as possible: only what a
provider needs to start the task, to limit it and to grant access.

A start prompt outside the repository contains the active mode and the hard
limits, and refers to the task file for everything else. Its text and the other
settings are documented in the repository for each provider.

This replaces the part of ADR 0012 that defines the developer role in
`.claude/agents/dependency-developer.md`. That file remains as a pointer.

The structure is defined in [agent tasks](../../operations/agents/index.md).

## Alternatives considered

- Keep a full copy of the prompt in the repository: versioned, but two complete
  texts drift apart and it stays written for one product.
- Move the start prompt completely into the repository: nothing to copy, but a
  change in the repository alone could then extend what the agent may do.
- A framework that abstracts several providers: adds a dependency of its own and
  more to maintain than two short task files.

## Consequences

Another provider can take over a role by a new invocation. Whether that works in
practice is tested in
[issue #179](https://github.com/quasipapa/youtube-player/issues/179).

The short start prompt exists twice, in the documentation and in the provider's
configuration. No check can compare them automatically; the more restrictive
version applies.

Task files cannot rely on convenient functions of one product. Where such a
function is useful, it belongs in the invocation and needs an alternative.
