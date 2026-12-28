---
scope: project
---

# Automated verification

This document describes what the automated tests of this plugin cover and where
their limits are. The commands and gates that run them are in the
[development workflow](../development/workflow.md#quality-gates).
Requirement-level automated and manual responsibility is maintained in the
[coverage matrix](coverage.md).

## Automated suite inventory

- `tests/unit/`: PHP metadata, parsing, rendering, preview and translation.
- `src/*.test.{js,jsx}` (jsdom) and `src/*.browser.test.jsx` (Vitest Browser
  Mode, real Chromium) plus `assets/js/*.test.js`: editor, frontend, parser,
  sizing, internationalization and editor preview controller.
- `tests/e2e/wordpress.pw.js`: Gutenberg persistence, frontend privacy gate, and
  the preview and availability check in the iframed editor canvas with local
  YouTube doubles, run against the integration site and the minimum-platform site.
- `tests/responsive/`: production markup at representative dimensions, portrait
  and landscape ratios, separate and combined size limits, narrow columns and
  alignment reflow. Tests use local iframe doubles and make no YouTube requests.
- `tests/accessibility/`: keyboard, focus, status, contrast, forced colors,
  multiple blocks and consent integration with local API doubles.
- `scripts/*.test.mjs`: Node.js contract tests of the base's scripts
  (`npm run test:ci`, described in [CI](../operations/ci.md#change-classes-and-jobs)).
  The plugin has no scripts of its own to test yet.

## Vitest projects

The two projects are described in the [test strategy](strategy.md#vitest-projects).
In this plugin, the browser project holds the editor component suite
`src/edit.browser.test.jsx`; the frontend, parser, sizing and editor preview
controller tests stay in jsdom.

The split is the outcome of the pilot in
[issue #80](https://github.com/quasipapa/youtube-player/issues/80): the 12
editor component tests passed in jsdom (part of the ~2.5 s jsdom run) and in
real Chromium (5.5 s wall time including browser start, 0.12 s test time).
jsdom stays the default for `test:js` and CI's JavaScript job; the browser
project runs through `test:js:browser` inside `npm run test:local` and reuses
its Playwright Docker server.

## Platforms and Plugin Check

The test strategy explains
[which suites depend on the WordPress version](strategy.md#wordpress-versions)
and how [Plugin Check](strategy.md#plugin-check) fails the gate. In this plugin,
the Playwright suites that need no WordPress site are `tests/responsive/` and
`tests/accessibility/`: they render `src/render.php` with the PHP of the pinned
Composer image and the unit-test stubs.

The block declares Block API version 3
([ADR 0015](../architecture/decisions/0015-block-api-version-3.md)). The gate
would not report a lower version, because the base ignores that Plugin Check
code. On the minimum WordPress version, the E2E suite fails instead: the editor
canvas is not iframed there with a lower version.
