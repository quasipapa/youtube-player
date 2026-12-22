---
scope: project
---

# Quality and technical requirements

<a id="nfr-001"></a>
## NFR-001 – Supported platform

The declared minimum platform is WordPress 6.6 and PHP 8.0. The editor script
depends on the `react-jsx-runtime` script that WordPress provides from 6.6.
Current WordPress and maintained PHP versions are additionally exercised where
the test tooling permits. Editors and visitors need a current version of a
supported evergreen browser with JavaScript enabled. See [ADR 0009](../architecture/decisions/0009-wordpress-6-6-minimum.md)
and, for dynamic rendering, [ADR 0002](../architecture/decisions/0002-minimum-wordpress-and-dynamic-rendering.md).

<a id="nfr-002"></a>
## NFR-002 – Metadata-driven dynamic block

The block is registered from `block.json`, uses server-side rendering, and loads
editor or frontend assets only in the relevant context.

<a id="nfr-003"></a>
## NFR-003 – Input and output safety

All external input is validated or normalized, and all generated output is
escaped for its output context. Unexpected values fail safely.

<a id="nfr-004"></a>
## NFR-004 – Internationalization

English is the source language and `yt-playlist-player` is the text domain. PHP,
JavaScript and block metadata use WordPress internationalization mechanisms; a
German translation and reproducibly generated POT, MO and JSON catalogs are
included.

<a id="nfr-005"></a>
## NFR-005 – Reproducible dependencies

JavaScript and PHP development dependencies are locked by `package-lock.json`
and `composer.lock`. Development dependencies are not shipped in the plugin.

<a id="nfr-006"></a>
## NFR-006 – Layered verification

Formatting, static analysis, unit, integration, browser, accessibility, Plugin
Check and production build checks have a common reproducible local entry point.
Human or external-service judgments remain separate manual checks. See
[ADR 0005](../architecture/decisions/0005-layered-quality-gate.md).

<a id="nfr-007"></a>
## NFR-007 – Reproducible release artifact

The release ZIP is built from an explicit runtime allowlist with deterministic
file ordering and timestamps, has one `yt-playlist-player/` root directory and
is accompanied by a SHA-256 checksum. See
[ADR 0006](../architecture/decisions/0006-reproducible-allowlisted-release-package.md).

<a id="nfr-008"></a>
## NFR-008 – License and provenance

Project-owned code is GPL-2.0-or-later. `LICENSE`, plugin metadata, package
metadata and `readme.txt` remain consistent; shipped third-party material is
recorded in `THIRD_PARTY_NOTICES.md` where applicable.

<a id="nfr-009"></a>
## NFR-009 – Timely and controlled dependency updates

Scope: operations. Every open Dependabot pull request is assessed within one day
under documented rules. An update reaches `main` only after the complete CI gate
passed on the current `main`. Updates outside the documented limits are decided
by the maintainer, and every assessment is recorded. See
[dependency updates](../operations/dependency-updates.md),
[ADR 0011](../architecture/decisions/0011-agent-processed-dependency-updates.md) and
[ADR 0012](../architecture/decisions/0012-separate-agent-roles-for-dependency-updates.md).

<a id="nfr-010"></a>
## NFR-010 – Provider-neutral processes

Scope: operations, development, testing. Processes performed with AI agents are
described in provider-neutral files in the repository, so that a person or an
agent of another provider can perform them. Provider-specific artifacts are kept
to the minimum needed to start and limit an agent, contain no rules of their own,
and are documented completely enough to recreate them. See
[agent tasks](../operations/agents/index.md) and
[ADR 0013](../architecture/decisions/0013-provider-neutral-agent-processes.md).

Automated and manual verification is mapped in the
[quality coverage matrix](../testing/coverage.md#quality-requirements).
