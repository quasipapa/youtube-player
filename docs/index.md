---
scope: project
---

# Documentation index — YouTube Playlist Player

The documents of this plugin. The [reading guide](reading-guide.md) has the
reading paths by role, the sources of truth and every document that
[wp-plugin-base](https://github.com/quasipapa/wp-plugin-base) manages, such as
setup, CI, releases and the binding
[documentation policy](documentation-policy.md). Base upgrades keep the guide
current; this index belongs to the plugin
([ADR 0014](architecture/decisions/0014-built-on-wp-plugin-base.md)).

## User guidance

For WordPress editors:

- [Block configuration](user/configuration.md) — settings of the block and its
  [messages](user/configuration.md#understand-messages).
- [Appearance](user/appearance.md) — size, alignment and presentation.
- [Privacy](user/privacy.md) — what visitors see and when YouTube is contacted.

For WordPress website administrators:

- [Site configuration](operations/site-configuration.md) — site-wide settings and
  responsibilities.

## Integrations

- [Integration contracts](integrations/index.md) — for theme and integration
  developers: [block attributes](integrations/block-attributes.md),
  [consent](integrations/consent.md) and [theming](integrations/theming.md).

## Requirements

- [Product](requirements/product.md) — functional requirements (FR-NNN).
- [Quality](requirements/quality.md) — non-functional requirements (NFR-NNN).
- [Privacy](requirements/privacy.md) — privacy requirements (NFR-PRIV-NNN).
- [Accessibility](requirements/accessibility.md) — accessibility requirements
  (NFR-A11Y-NNN).

## Architecture

- [Overview](architecture/overview.md) — boundaries, public interfaces and
  invariants.
- [Runtime](architecture/runtime.md) — flows in the editor and on the frontend.
- [Layout](architecture/layout.md) — player sizing and responsive behavior.
- [Development](architecture/development.md) — what PHP, JavaScript and SCSS
  own.
- [Decisions](architecture/decisions/) — ADRs, indexed in the
  [overview](architecture/overview.md#architecture-decisions).

## Testing

- [Automated verification](testing/automated.md) — what runs where.
- [Coverage](testing/coverage.md) — requirement-to-test mapping and gaps.
- [Manual acceptance](testing/manual-acceptance.md) — reusable manual cases
  (MAN-NNN).

## Operations

For plugin maintainers, in addition to the managed documents:

- [Plugin-specific maintenance](operations/plugin-maintenance.md) — YouTube, the
  dependency process and release records.
- [Dependency updates](operations/dependency-updates.md) — how Dependabot pull
  requests are assessed and merged.
- [Agent tasks](operations/agents/index.md) — recurring tasks that AI agents
  perform on their own, and how a provider starts them.

## Planning and evidence

- [Ideas](ideas.md) — uncommitted possibilities (IDEA-NNN).
- [Roadmap](roadmap.md) — desired outcomes (RM-NNN).
- [Traceability](traceability.md) — from ideas and outcomes to releases.
- [Audits](audits/index.md) — dated investigations and evidence, including the
  [release audits](audits/releases/index.md).
- [Project history](project-history.md) — how the project came about.
- [WordPress/Codex MCP investigation](mcp/index.md) — a separate excursus.

## Plugin-specific documents

Roles of the documents and directories that the
[document roles](documentation-policy.md#document-roles) of the policy do not
name. One line each: the document, its role, and what it must not contain.

- `operations/plugin-maintenance.md` — maintenance that only this plugin needs
  (YouTube, its dependency process and audit records); not the general support,
  security, update and review process of `operations/maintenance.md`.
- `operations/dependency-updates.md` — how open Dependabot pull requests are
  assessed and merged; not which updates Dependabot proposes.
- `operations/agents/` — provider-neutral tasks for AI agents and the
  configuration that starts them; not the rules of the processes they perform.
- `.claude/agents/` — the provider-specific start of an agent role; only a
  pointer to its task in `operations/agents/`.
- `mcp/` — the separate WordPress/Codex MCP investigation with its own index;
  not part of the plugin's development workflow. A change to it updates its
  index.
- `project-history.md` — a short orientation on how the project came about;
  like a dated record it keeps the facts of their time. Not current policy, not
  the backlog.
- `ANFORDERUNGEN-UND-UMSETZUNGSPLAN.md` — the German entry point kept for old
  links; it only links to the current documents and is no second source of
  requirements.
