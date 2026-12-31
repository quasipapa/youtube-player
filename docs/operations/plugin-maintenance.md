---
scope: project
---

# Plugin-specific maintenance

What maintaining YouTube Playlist Player needs beyond the general
[maintenance and support](maintenance.md) process, which wp-plugin-base manages.

## YouTube

The plugin depends on YouTube's IFrame Player API and on behavior outside the
plugin's control. Before deploying a release, recheck availability, embedding
permissions, contacted hosts and privacy behavior; see
[privacy for editors](../user/privacy.md) and the
[privacy requirements](../requirements/privacy.md).

The [regular review](maintenance.md#regular-review) of external services covers
the YouTube IFrame API documentation and YouTube's privacy documentation.

Reports must not contain private playlist identifiers, in addition to the data
that the [support process](maintenance.md#support-process) excludes.

## Dependency updates

Open Dependabot pull requests are assessed and merged as
[dependency updates](dependency-updates.md) describes
([ADR 0011](../architecture/decisions/0011-agent-processed-dependency-updates.md)).

The plugin has two `overrides` entries of its own, for `ws` below
`@php-wasm/node` and `@php-wasm/xdebug-bridge`; the
[audit record](../audits/dependency-audit-alert-96.md) gives the reason and the
removal criterion. All other entries in `package.json` come from
wp-plugin-base. [Overrides](maintenance.md#overrides) links to their reasons and
says how to record an entry that the plugin adds.

The dependency audits for [issue #63](../audits/dependency-audit-63.md),
[issue #147](../audits/dependency-audit-147.md) and
[December 2026](../audits/dependency-audit-2026-12.md) are history: they
record the decisions made before the adoption of the base.

## Release records

The [release records](releases.md#release-record) are listed in the
[release audits](../audits/releases/index.md). For this plugin, a record also
names the manual privacy, accessibility and theme checks that were repeated.
