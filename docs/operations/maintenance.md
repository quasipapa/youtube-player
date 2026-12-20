# Maintenance and support

This document describes the maintenance process for YouTube Playlist Player
after the 0.1.x release line.

## Supported platforms

The supported WordPress and PHP baseline is defined by
[NFR-001](../requirements/quality.md#nfr-001). The current declared and tested
versions are summarized in the [project version matrix](../development/versions.md).
A current version of a supported evergreen browser with JavaScript enabled is
also required.

WordPress compatibility is verified with the configured `@wordpress/env`
version and the browser suites. The CI PHP matrix checks the configured
compatibility boundaries. Older WordPress, PHP, or browser versions may work,
but are not guaranteed or tested.

The plugin depends on YouTube's IFrame Player API and on behavior outside the
plugin's control. Availability, embedding permissions, contacted hosts and
privacy behavior must be rechecked before deployment; see
[the privacy documentation](../user/privacy.md).

## Support process

Use the repository issue templates for reproducible bugs and planned work:

1. Search existing issues and confirm the problem on the current release.
2. Include the plugin version, WordPress version, PHP version, browser, theme,
   configuration, reproduction steps and relevant console or server output.
3. Do not include passwords, tokens, personal data, full visitor URLs or private
   playlist identifiers in an issue.
4. A maintainer triages new reports, assigns labels and records the affected
   supported versions.

Questions and feature requests should be kept separate from security reports.
There is no guaranteed response or fix time for unsupported platform versions.

## Security process

Do not report a suspected vulnerability in a public issue. Follow
[SECURITY.md](../../SECURITY.md) for private reporting and the information needed
to investigate it.

Security fixes are developed on a dedicated branch, reviewed through a pull
request, and verified against the complete quality gate before release. The
release notes state the affected versions, severity where appropriate, and the
upgrade or mitigation instructions.

## Dependency and compatibility review

Dependabot checks npm and GitHub Actions dependencies weekly. Tightly coupled
npm packages are grouped into one pull request each: `wordpress-development`
for `@wordpress/*`, and `markdown-tooling` for `markdownlint`,
`markdownlint-cli` and `markdown-it`, which pin each other to narrow ranges.
All remaining npm minor and patch updates share the
`development-minor-and-patch` pull request, and all GitHub Actions updates share
`github-actions`. Major npm updates outside the coupled groups arrive as
individual pull requests so that breaking changes are reviewed separately.
Dependabot proposes a new version only after the `cooldown` period in
`.github/dependabot.yml`; security updates are not delayed
([ADR 0011](../architecture/decisions/0011-agent-processed-dependency-updates.md)).
How open pull requests are assessed and merged is defined in
[dependency updates](dependency-updates.md).
When a grouped update raises a package that also has an `overrides` entry,
check whether the override is still needed and still outside every vulnerable
range (see [setup](../development/setup.md)). Pull requests from
Dependabot must pass the same CI checks as all other changes. A maintainer
reviews, at least monthly and before each release:

- open Dependabot alerts and pull requests;
- the PHP and WordPress versions exercised by CI;
- the pinned GitHub Action SHAs and their upstream release notes;
- YouTube IFrame API and privacy documentation changes;
- the release ZIP contents and version declarations.

Development dependencies are not shipped in the plugin ZIP. Do not apply
automatic breaking upgrades or `npm audit fix --force`; update intentionally,
review the lockfile, and run the complete local and CI quality gates.

Rules for `overrides` in `package.json`:

- Every entry has a reason and a removal criterion, recorded in the latest
  dependency audit. Remove an entry when its criterion is met, or when
  `npm explain` shows that it no longer matches any package.
- Before overriding a transitive package to fix an alert, confirm that the
  consumer imports it. A package that bundles the vulnerable code into its own
  files cannot be fixed by an override. The override would only close the
  alert. Assess the reachable code path instead, and dismiss the alert with a
  reason and a revisit criterion.
- Check each target version against the GitHub Advisory Database before
  committing it.

Dated evidence for alert remediations is in the dependency audit records for
[issue #63](../audits/dependency-audit-63.md),
[issue #147](../audits/dependency-audit-147.md) and
[December 2026](../audits/dependency-audit-2026-12.md). The latest record holds
the current removal criteria for every `overrides` entry.

## Release cadence and records

Patch releases are for compatible bug or security fixes. Minor releases may add
backward-compatible features. Major releases may change supported platforms or
behavior and require migration notes. Every release updates the changelog,
documents user-visible changes and records any manual privacy, accessibility or
theme checks that were repeated.

The release procedure, ZIP verification and tag approval are documented in
[release packaging](releases.md). Creating and pushing a release tag is an explicit
maintainer action.
