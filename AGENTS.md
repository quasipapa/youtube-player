---
scope: project
---

# AGENTS.md — YouTube Playlist Player (WordPress plugin)

> Entry point for coding agents (Vibe, Codex and others). **Before the first
> change, read the [agent rules](docs/development/agent-rules.md).** They are
> binding and hold the working rules, commands and definition of done. This file
> adds only what is specific to this plugin.

## Project

WordPress plugin **YouTube Playlist Player** (pre-1.0 alpha): a Gutenberg block
`yt-playlist-player/player` for navigating a YouTube playlist. The block is
dynamically rendered via `src/render.php`; YouTube is contacted only after the
consent gate is accepted.

- **Language for code, comments, commits and documentation**: English (the
  legacy root file `ANFORDERUNGEN-UND-UMSETZUNGSPLAN.md` stays German as a
  historical entry point).
- **Minimum WordPress and PHP**: [NFR-001](docs/requirements/quality.md#nfr-001).
- **Text domain**: `yt-playlist-player`, with a German translation (`de_DE`).
- **License**: GPL-2.0-or-later.
- **Base**: built on [wp-plugin-base](https://github.com/quasipapa/wp-plugin-base)
  ([ADR 0014](docs/architecture/decisions/0014-built-on-wp-plugin-base.md));
  base version in `template-meta/base-lock.json`.

## Never

- Edit a file listed under `managed` in `template-meta/file-classes.json`, or
  anything in `template-meta/`: they change only through a
  [base upgrade](docs/using-the-base/upgrade.md).
- Edit `node_modules/`, `vendor/`, `build/`, `dist/` or generated translation
  catalogs.
- Force-push, or commit directly on `main`: changes go through pull requests
  with a green CI gate.
- Merge a pull request: the maintainer merges.

## Read next

- [Agent rules](docs/development/agent-rules.md) — see above.
- [Reading guide](docs/reading-guide.md) — reading paths by role and sources of
  truth.
- [Documentation index](docs/index.md) — the documents of this plugin.

## Rules of this plugin

Rules that only this plugin needs, and its exceptions to the agent rules.

- **Privacy invariants** (details: [privacy requirements](docs/requirements/privacy.md),
  [ADR 0003](docs/architecture/decisions/0003-deferred-youtube-loading-and-consent.md)):
  use `youtube-nocookie.com`, contact no YouTube or Google resource before an
  accepted activation, and never turn invalid input into an embed URL.
- **Private playlist IDs**: never put them in commits, issues or pull requests.
- **Provider-neutral processes**: describe processes in neutral repository files
  and use as few provider-specific artifacts as possible
  ([agent tasks](docs/operations/agents/index.md#layers)).
- **Dependabot pull requests** follow the
  [dependency update process](docs/operations/dependency-updates.md). There, the
  checks of the [plan](docs/operations/dependency-updates.md#implementation-plan)
  and a green **CI gate** take the place of the local gates in the
  [definition of done](docs/development/agent-rules.md#definition-of-done).

## Project structure

```text
yt-playlist-player.php   Plugin bootstrap: header, YTPP_VERSION, block registration, AJAX editor preview
src/                     Editable block sources: edit.jsx/view.js, SCSS, block.json, render.php
includes/                PHP helper classes (playlist parser, player sizing, editor preview)
assets/js/               Editor preview controller
languages/               Text domain yt-playlist-player; de_DE PO editable, POT/MO/JSON generated
tests/                   PHPUnit (tests/unit) + Playwright (e2e, responsive, accessibility)
scripts/                 Build, CI, documentation and i18n scripts
docs/                    Project documentation (entry point: docs/index.md)
docs/using-the-base/     Guides of wp-plugin-base
template-meta/           Base lock, file classes and schemas
plugin.config.json       The plugin's values (slug, prefixes, package lists) for the base scripts
CHANGELOG.md             The only changelog; readme.txt shows its current release
.claude/agents/          Claude Code configuration of agent roles (tasks: docs/operations/agents/)
.github/workflows/       ci.yml and release.yml
build/, dist/            Generated artifacts
node_modules/, vendor/   Dependencies
```
