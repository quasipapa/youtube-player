---
scope: project
---

# ADR 0011: Process Dependabot pull requests with a scheduled cloud agent

- Status: Accepted; prepare mode approved on 2026-12-27, merging needs a separate
  approval
- Date of decision: 2026-12-20
- Evidence: processing of #164, #165 and #167–#170 on 2026-12-20, including the
  prerequisite fix #171
- Affected requirements: [NFR-009](../../requirements/quality.md#nfr-009),
  [NFR-006](../../requirements/quality.md#nfr-006)

## Context

[ADR 0010](0010-verified-main-commits.md) makes merging serial: after each
merge, the next pull request must be updated and pass CI again. Processing
several Dependabot pull requests therefore keeps the maintainer waiting, even
when every update is harmless.

The evidence series shows that a green or red check alone does not decide the
matter. Four of six pull requests needed no change of their own. One needed a
lockfile conflict resolved. One needed a coupled Playwright version raised as
well as conflicts resolved. All six were blocked by a cause outside the updates.

## Decision

A Claude Code scheduled task in Anthropic's cloud assesses open Dependabot pull
requests once a day, following the rules in
[dependency updates](../../operations/dependency-updates.md). It starts in
report-only mode. Merging eligible pull requests is the intended next stage and
requires the maintainer's approval after a trial.

Updates that are not clearly harmless are always left to the maintainer.

Dependabot waits seven days before it proposes a new version. Passing checks do
not reveal a compromised release, and such releases are often discovered within
days. Security updates are not delayed.

## Alternatives considered

- GitHub auto-merge without an agent: free and simple, but cannot resolve
  conflicts or raise coupled versions. It also does not update an outdated
  branch by documented behavior, and merges made with the default
  `GITHUB_TOKEN` do not start the verification run on `main` that ADR 0010
  requires.
- Claude in GitHub Actions: comparable abilities, but needs credentials stored
  in the repository and a separate token so that its pushes start CI.
- An agent started by cron on the development host: can run the complete local
  gate, but would process external content with the maintainer's user account,
  Docker access and a GitHub login for all repositories. It also depends on the
  host running. It remains the fallback if the cloud task cannot merge or notify
  reliably.
- A trigger for each new pull request: faster, but parallel runs would compete
  for the serial merge order.

## Consequences

The maintainer reviews reports instead of supervising each CI run. During the
trial, merging stays manual.

The process depends on an external service in research preview and uses the
maintainer's Claude subscription. Neither is needed to build, test or release
the plugin; the rules can be applied by hand.

The limits of the agent are instructions, not technical permissions. The
protected branch remains the technical safeguard against merging a change that
did not pass CI.
