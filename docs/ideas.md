---
scope: project
---

# Ideas

Ideas preserve possibilities and questions without promising implementation or
a release. An idea remains as provenance when formalized, rejected or deferred.

<a id="idea-001"></a>
## IDEA-001 – Reusable documentation schema and Codex skill

**Scope:** documentation, development\
**Status:** evaluating\
**Roadmap:** [RM-004](roadmap.md#rm-004), [RM-005](roadmap.md#rm-005)

Extract the documentation model proven here into a technology-neutral,
versioned template plus a focused Codex skill with initialize, audit, update and
trace workflows. Keep the generic schema independent from the WordPress plugin
foundation so non-WordPress projects can use it.

Open questions:

- Which parts remain useful after several real maintenance changes?
- Should distribution be a standalone skill, a repository template or both?
- Which link and relationship checks justify deterministic scripts?

Practical-use evidence from November 2026 is in the
[documentation schema audit](audits/documentation-schema-practice-2026-11.md);
the extraction decision is open in
[issue #137](https://github.com/quasipapa/youtube-player/issues/137).

<a id="idea-002"></a>
## IDEA-002 – Pilot OpenSpec for a substantial future change

**Scope:** documentation, development\
**Status:** deferred\
**Roadmap:** [RM-005](roadmap.md#rm-005)

Evaluate OpenSpec on one bounded, meaningful functional change after the current
documentation structure is stable. If adopted, OpenSpec specs would become the
authoritative behavioral specification and `docs/requirements/` would become an
overview rather than a competing source. Adoption requires a separate ADR.

<a id="idea-003"></a>
## IDEA-003 – Change-sensitive CI paths

**Scope:** development, testing, documentation\
**Status:** formalized\
**Roadmap:** [RM-003](roadmap.md#rm-003)\
**Formalized as:** [Issue #73](https://github.com/quasipapa/youtube-player/issues/73)

Use a short documentation validation path for known docs-only changes while
preserving complete checks for code, tooling and uncertain paths. The workflow
change follows documentation modularization and is recorded in
[ADR 0007](architecture/decisions/0007-change-sensitive-ci.md).

<a id="idea-004"></a>
## IDEA-004 – Direct minimum-WordPress integration coverage

**Scope:** testing\
**Status:** formalized\
**Formalized as:** [Issue #115](https://github.com/quasipapa/youtube-player/issues/115)

The integrated Plugin Check site uses a newer WordPress installation than the
declared minimum; the concrete values are in the
[version matrix](development/versions.md). Consider a separate minimum-version
integration lane that does not run Plugin Check. Static PHP compatibility checks
do not prove WordPress runtime behavior.

**Outcome:** delivered as the minimum-platform lane (`npm run test:minimum`, CI
job **WordPress minimum integration**). Its first run exposed
[issue #132](https://github.com/quasipapa/youtube-player/issues/132), which led
to the WordPress 6.6 minimum in
[ADR 0009](architecture/decisions/0009-wordpress-6-6-minimum.md).

<a id="idea-005"></a>
## IDEA-005 – Block API version 3

**Scope:** product, development\
**Status:** formalized\
**Formalized as:** [Issue #133](https://github.com/quasipapa/youtube-player/issues/133)

The block declares API version 2, and Plugin Check reports it as too low. With
the WordPress 6.6 minimum from
[ADR 0009](architecture/decisions/0009-wordpress-6-6-minimum.md), version 3 is
available on every supported version. Adopting it can render the editor canvas
in an iframe, which affects the editor preview, the availability check and
editor styles. The issue collects the decision criteria and the spike result
before a Go/No-Go.

**Outcome:** adopted in
[ADR 0015](architecture/decisions/0015-block-api-version-3.md).

<a id="idea-006"></a>
## IDEA-006 – Automated detection of duplicated documentation

**Scope:** documentation, development\
**Status:** deferred

The [single source](documentation-policy.md#single-source) rule is enforced
automatically only for version numbers, through the
[version matrix](development/versions.md) check in `npm run check:docs`. Other
restated rules are found only by review. The release naming rules, for example,
were copied into three documents during the v0.2.0 release and consolidated
afterwards in [pull request #161](https://github.com/quasipapa/youtube-player/pull/161).

A report-only extension of `npm run check:docs` could list sentences or longer
word sequences that appear in more than one document outside the dated records.

Open questions:

- Which unit and threshold find restated rules without flagging tables,
  boilerplate and short link sentences?
- How are intended repetitions allowlisted, for example the pull request
  template?
- Should the check stay a report, or fail CI once false positives are rare?

**Outcome:** deferred by the maintainer on 2026-12-27. A trial on 2026-12-23
searched the documents for sequences of eight words that appear more than once.
It gave seven matches, all harmless. The real contradictions were outdated or
reworded statements, which a comparison of the wording does not find.
