---
scope: project
---

# Traceability index

This index summarizes relationships; linked requirements, ADRs, issues, tests
and releases remain authoritative. Stable IDs are defined by the
[documentation policy](documentation-policy.md).

## Roadmap and ideas

| Outcome | Inputs | Actionable work | Delivery |
| --- | --- | --- | --- |
| [RM-001](roadmap.md#rm-001) | accepted requirements and historical implementation steps | closed issues 1–18 and related follow-ups | [v0.1.0 Alpha](https://github.com/quasipapa/youtube-player/releases/tag/v0.1.0) |
| [RM-002](roadmap.md#rm-002) | documentation audit and current discussion | [#35](https://github.com/quasipapa/youtube-player/issues/35) | documentation change, no player release |
| [RM-003](roadmap.md#rm-003) | [IDEA-003](ideas.md#idea-003) | [#73](https://github.com/quasipapa/youtube-player/issues/73) | development infrastructure |
| [RM-004](roadmap.md#rm-004) | proven player foundation and [IDEA-001](ideas.md#idea-001) | [#22](https://github.com/quasipapa/youtube-player/issues/22) | separately versioned foundation |
| [RM-005](roadmap.md#rm-005) | [IDEA-001](ideas.md#idea-001), [IDEA-002](ideas.md#idea-002) | not yet actionable | none |

## Requirements, decisions and verification

| Requirements | Architectural context | Verification coverage |
| --- | --- | --- |
| [FR-001–FR-004](requirements/product.md#fr-001) | [runtime architecture](architecture/runtime.md), [ADR 0002](architecture/decisions/0002-minimum-wordpress-and-dynamic-rendering.md) | [functional coverage](testing/coverage.md#functional-requirements) |
| [FR-005–FR-010](requirements/product.md#fr-005) | [runtime architecture](architecture/runtime.md), [ADR 0003](architecture/decisions/0003-deferred-youtube-loading-and-consent.md) | [functional coverage](testing/coverage.md#functional-requirements) |
| [FR-011–FR-015](requirements/product.md#fr-011) | [layout architecture](architecture/layout.md) | [functional coverage](testing/coverage.md#functional-requirements) |
| [NFR-PRIV-001–008](requirements/privacy.md#nfr-priv-001) | [ADR 0003](architecture/decisions/0003-deferred-youtube-loading-and-consent.md), [ADR 0004](architecture/decisions/0004-same-origin-editor-preview.md) | [privacy coverage](testing/coverage.md#privacy-requirements) |
| [NFR-A11Y-001–008](requirements/accessibility.md#nfr-a11y-001) | [runtime architecture](architecture/runtime.md) | [accessibility coverage](testing/coverage.md#accessibility-requirements) |
| [NFR-001–010](requirements/quality.md#nfr-001) | [development architecture](architecture/development.md), [ADR 0005](architecture/decisions/0005-layered-quality-gate.md), [ADR 0006](architecture/decisions/0006-reproducible-allowlisted-release-package.md), [ADR 0009](architecture/decisions/0009-wordpress-6-6-minimum.md), [ADR 0010](architecture/decisions/0010-verified-main-commits.md), [ADR 0011](architecture/decisions/0011-agent-processed-dependency-updates.md), [ADR 0012](architecture/decisions/0012-separate-agent-roles-for-dependency-updates.md), [ADR 0013](architecture/decisions/0013-provider-neutral-agent-processes.md), [ADR 0015](architecture/decisions/0015-block-api-version-3.md) | [quality coverage](testing/coverage.md#quality-requirements) |

The CI optimization links [ADR 0007](architecture/decisions/0007-change-sensitive-ci.md)
to [issue #73 evidence](audits/ci-73.md). Direct minimum-WordPress integration
coverage from [IDEA-004](ideas.md#idea-004) is delivered by
[issue #115](https://github.com/quasipapa/youtube-player/issues/115); its
finding [issue #132](https://github.com/quasipapa/youtube-player/issues/132) is
decided in [ADR 0009](architecture/decisions/0009-wordpress-6-6-minimum.md).
Both shipped in
[v0.2.0 Alpha](https://github.com/quasipapa/youtube-player/releases/tag/v0.2.0)
([milestone](https://github.com/quasipapa/youtube-player/milestone/9),
[issue #134](https://github.com/quasipapa/youtube-player/issues/134),
[release audit](audits/releases/0.2.0.md)), together with the
[dependency audit for issue #147](audits/dependency-audit-147.md).
Block API version 3, [IDEA-005](ideas.md#idea-005), was evaluated in
[issue #133](https://github.com/quasipapa/youtube-player/issues/133) and is
decided in [ADR 0015](architecture/decisions/0015-block-api-version-3.md).
Automated detection of duplicated documentation for the
[single source](documentation-policy.md#single-source) rule is collected as
[IDEA-006](ideas.md#idea-006), which is deferred after a trial.
The agent-based processing of Dependabot pull requests
([NFR-009](requirements/quality.md#nfr-009)) is on trial in
[issue #176](https://github.com/quasipapa/youtube-player/issues/176). Its
independence from one provider ([NFR-010](requirements/quality.md#nfr-010)) is to
be tested in [issue #179](https://github.com/quasipapa/youtube-player/issues/179).

The coverage matrix owns requirement-to-test mapping and known verification
gaps. Test suites are inventoried in [automated testing](testing/automated.md),
reusable human procedures are in
[manual acceptance](testing/manual-acceptance.md), and actual release results are
in the [release audits](audits/releases/index.md).
