---
scope: project
---

# Project history

This page is a concise orientation, not the operational backlog or a duplicate
requirements source. Git commits, pull requests, issues, milestones and releases
are the detailed historical record.

## Foundation and MVP

The repository, local WordPress environment, build tools, licensing and GitHub
organization were established in steps 0–5. Steps 6–8 added the dynamic block,
robust playlist parsing and the privacy-gated YouTube player.

## Product completion for the alpha

Steps 8a–12 added the keyless availability check, complete playlist navigation,
responsive sizing, translations, accessibility and consent-manager integration.
The keyless check is documented in [ADR 0001](architecture/decisions/0001-keyless-playlist-availability-check.md).

## Quality and release

Steps 13–17 established the layered local quality gate, GitHub CI, reproducible
ZIP packaging, automated releases and maintenance policy. The first complete
release workflow published [v0.1.0 Alpha](https://github.com/quasipapa/youtube-player/releases/tag/v0.1.0)
on 12 September 2026.

[v0.2.0 Alpha](https://github.com/quasipapa/youtube-player/releases/tag/v0.2.0),
published on 1 December 2026, raised the supported WordPress minimum to 6.6
after the editor part of 0.1.0 had proven unusable on 6.1–6.5
([ADR 0009](architecture/decisions/0009-wordpress-6-6-minimum.md)). It added
no features. The release introduced a minimum-platform test lane, moved the
complete gate to the current WordPress release and published 0.x versions as
GitHub pre-releases. See the [release audit](audits/releases/0.2.0.md).

## Documentation and CI after the first release

[Issue #35](https://github.com/quasipapa/youtube-player/issues/35) restructured
the project documentation into binding documents with stable identifiers and
role-based reading paths ([RM-002](roadmap.md#rm-002)).
[Issue #73](https://github.com/quasipapa/youtube-player/issues/73) shortened CI
for documentation-only changes behind a stable required gate
([RM-003](roadmap.md#rm-003),
[ADR 0007](architecture/decisions/0007-change-sensitive-ci.md)).
[ADR 0010](architecture/decisions/0010-verified-main-commits.md) added
up-to-date pull requests and verified `main` commits.

## Reusable plugin foundation

[Issue #22](https://github.com/quasipapa/youtube-player/issues/22) extracted the
reusable plugin foundation as
[wp-plugin-base](https://github.com/quasipapa/wp-plugin-base)
([RM-004](roadmap.md#rm-004)). The plugin is built on it since December 2026
([ADR 0014](architecture/decisions/0014-built-on-wp-plugin-base.md));
[v0.2.1 Alpha](https://github.com/quasipapa/youtube-player/releases/tag/v0.2.1)
was the first release on it.

## Current work

Roadmap- and idea-backed work that is still open:

- [Issue #137](https://github.com/quasipapa/youtube-player/issues/137) decides
  whether to extract the documentation schema as a reusable template
  ([RM-005](roadmap.md#rm-005), [IDEA-001](ideas.md#idea-001)).
- [Issue #133](https://github.com/quasipapa/youtube-player/issues/133) decides
  on Block API version 3 ([IDEA-005](ideas.md#idea-005)).

See the [roadmap](roadmap.md) for desired outcomes and the
[open issues](https://github.com/quasipapa/youtube-player/issues) for current
task status.
