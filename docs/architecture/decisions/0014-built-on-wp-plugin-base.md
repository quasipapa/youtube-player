---
scope: project
---

# ADR 0014: Build the plugin on wp-plugin-base

- Status: Accepted
- Date of decision: 2026-12-22
- Evidence: phase D of [issue #22](https://github.com/quasipapa/youtube-player/issues/22),
  carried out in [wp-plugin-base#21](https://github.com/quasipapa/wp-plugin-base/issues/21);
  the [adoption inventory](https://github.com/quasipapa/wp-plugin-base/blob/main/template-docs/audits/youtube-player-adoption-2026-12-22.md)
  of 2026-12-22
- Affected requirements: [NFR-006](../../requirements/quality.md#nfr-006),
  [NFR-007](../../requirements/quality.md#nfr-007)

## Context

[wp-plugin-base](https://github.com/quasipapa/wp-plugin-base) was copied from
this repository on 2026-11-03. Since then, its tooling and generic
documentation were kept in step with this plugin by hand. The two copies
drifted: in December 2026, 26 of the 64 files that the base manages differed,
and improvements went in both directions. This plugin had no
`plugin.config.json` and no lock, so the base's audit and upgrade could not
reach it.

## Decision

Build the plugin on wp-plugin-base. The adoption from release v0.5.0 added the
base's files, wrote `plugin.config.json` with the plugin's existing values and
`template-meta/base-lock.json`.

- **Managed files** (`template-meta/file-classes.json`) belong to the base. A
  change to one is made in the base and reaches this plugin with an upgrade
  pull request from `node scripts/base-upgrade.mjs`. A change that this plugin
  has to make first stays a local change: `node scripts/base-audit.mjs` reports
  it as `locally-modified` until the base takes it over.
- **Seeded files** and the plugin's own files belong to this plugin.
- Plugin-specific parts of managed documents live in the plugin's own
  documents, whose roles are listed in the
  [documentation index](../../index.md#plugin-specific-documents).
- Slug, text domain, block name, PHP prefixes and everything stored on sites
  stay unchanged.

At the adoption, every conflicting managed file took the base's version, so no
local change remains.

## Alternatives considered

- Keep synchronizing by hand: each improvement has to be ported twice, and the
  audit of the drift is manual.
- Share only reusable workflows or composite actions: covers CI, but not the
  scripts and the documentation. Phase B of issue #22 decides on it separately,
  with this plugin as the second consumer.

## Consequences

The base's checks apply to the whole plugin: every Markdown document carries a
`scope` marker, Plugin Check fails on every finding, and `CHANGELOG.md` is the
only changelog, from which `npm run changelog:readme` writes the current
release into `readme.txt`. The ZIP also ships `CHANGELOG.md`.

Changes to the managed files go through the base, which adds a release and an
upgrade pull request before they arrive here.
