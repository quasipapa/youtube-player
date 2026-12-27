---
scope: project
---

# ADR 0012: Separate review and implementation in dependency updates

- Status: Accepted; the developer role is active in prepare mode since 2026-12-27.
  The location of the role definition is superseded by
  [ADR 0013](0013-provider-neutral-agent-processes.md)
- Date of decision: 2026-12-20
- Evidence: processing of #164, #165, #167–#170 and #171 on 2026-12-20; proposal
  of the project owner
- Affected requirements: [NFR-009](../../requirements/quality.md#nfr-009)

## Context

[ADR 0011](0011-agent-processed-dependency-updates.md) lets one agent assess
Dependabot pull requests and, in a later stage, adjust and merge them. The same
agent would then approve its own changes. It would also only report a problem
that needs a change outside the pull request, such as the broken translation
check fixed in #171, and leave the whole solution to the maintainer.

Four of the six pull requests in the evidence series needed no implementation.

## Decision

Use two roles:

- **Maintainer support** (Opus) assesses each pull request, writes the
  implementation plan, reviews the result and acts for the maintainer within the
  documented limits.
- **Developer** (Sonnet) implements a plan. It is started only when something
  has to be changed, and it never merges.

Both work in the same cloud scheduled task. Maintainer support leads the run and
starts the developer as a subagent defined in
`.claude/agents/dependency-developer.md`, so that the role is versioned and
reviewed like code.

After at most two rounds of rework, the case goes to the maintainer. Changes to
code, tests or CI are prepared by the agents but always merged by the
maintainer.

The roles are introduced in stages. The operating process is defined in
[dependency updates](../../operations/dependency-updates.md).

## Alternatives considered

- One agent for everything: simpler and sufficient for updates without
  adjustments, but nobody except CI checks its changes.
- Two separate scheduled tasks: they would have to hand over work through
  comments or labels and wait for each other's schedule.
- Separate GitHub identities for the roles: would enforce the separation
  technically, but needs a second account or a GitHub App. Not justified while
  the maintainer merges every change to code, tests or CI.

## Consequences

Problems outside a pull request can arrive as a reviewed proposal instead of
only a message. Runs with an implementation use more of the maintainer's Claude
subscription.

Both roles use the maintainer's GitHub authorization. Their separation is an
instruction, not a technical permission. The review is also not fully
independent, because maintainer support wrote the plan. It therefore checks the
actual diff against the operating process first, and only then against the plan.
