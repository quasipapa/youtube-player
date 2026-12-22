---
scope: project
---

# Automated verification

Commands, selection guidance and expected results for focused checks and the
complete local gate are defined in the development
[quality-gate workflow](../development/workflow.md#quality-gates). This document
describes what the automated tests cover and where their limits are.
Requirement-level automated and manual responsibility is maintained in the
[coverage matrix](coverage.md).

## Automated suite inventory

- `tests/unit/`: PHP metadata, parsing, rendering, preview and translation.
- `src/*.test.{js,jsx}` (jsdom) and `src/*.browser.test.jsx` (Vitest Browser
  Mode, real Chromium) plus `assets/js/*.test.js`: editor, frontend, parser,
  sizing, internationalization and editor preview controller.
- `tests/e2e/wordpress.pw.js`: Gutenberg persistence and frontend privacy gate,
  run against the integration site and the minimum-platform site.
- `tests/responsive/`: production markup at representative dimensions, portrait
  and landscape ratios, separate and combined size limits, narrow columns and
  alignment reflow. Tests use local iframe doubles and make no YouTube requests.
- `tests/accessibility/`: keyboard, focus, status, contrast, forced colors,
  multiple blocks and consent integration with local API doubles.
- `scripts/*.test.mjs`: Node.js contract tests of the base's scripts:
  classification and gate, Markdown parsing, version and package checks,
  the readme changelog and the base upgrade. Run with `npm run test:ci`;
  only Node.js, Git and Python are needed. These files are managed by
  wp-plugin-base; a test of this plugin's own scripts goes into a new
  `scripts/<name>.test.mjs`.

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

## CI workflow acceptance

The implementation author (Codex or contributor) runs `npm run check:docs`,
`npm run test:ci`, `npm run plugin:zip`, `npm run check:package` and the full
`npm run test:local` gate. Then the author opens temporary draft probes against
the implementation branch: Markdown only, `readme.txt` only and an unknown path.
GitHub Actions must select the classes described in the
[CI contract](../operations/ci.md#change-classes-and-jobs). The implementation PR
itself verifies the code/tooling path. Inspect actual job conclusions, including
deliberate skips and the final gate, rather than just the workflow conclusion.

The author introduces an invalid link and a duplicate stable ID in a docs probe,
one at a time. Each must fail documentation and the final gate. Restore the valid
fixture and verify recovery. Add `ci:full` to a valid docs probe, observe full
jobs, then remove it and verify the docs path returns. No probe is merged.

The maintainer reviews the run evidence before replacing individual required
checks with `CI gate`. After migration, inspect a failing probe's merge state
and required-check rollup to confirm it is blocked. Re-read the ruleset to confirm
other branch protections remain unchanged. The author records run URLs, commit
SHAs, job conclusions and unresolved limitations in a dated audit, such as
[the issue #73 audit](../audits/ci-73.md).

Release verification uses a manual `Release` dispatch on the candidate branch
with a matching `release_tag`. All verification must run while publication is
skipped. See [publish](../operations/releases.md#publish).
The registered Release workflow can be dispatched against the implementation
branch before merge; inspect that run's publication step to confirm it skipped.

Plugin Check runs only against the files of the ZIP, and every error or warning
fails the gate ([Plugin Check](strategy.md#plugin-check)). The codes that
`scripts/plugin-check.sh` ignores, each with its reason, cover block API
version 2, the GitHub update URI, the YouTube name, explicit bundled
translation loading and the Markdown files the ZIP ships. The block
deliberately stays on API version 2 until
[issue #133](https://github.com/quasipapa/youtube-player/issues/133) decides on
version 3.

The integration site uses the configured WordPress and PHP test versions: the
current WordPress release declared as `Tested up to` in `readme.txt`, with a
maintained PHP version. `npm run check:docs` fails when the integration version
and `Tested up to` differ. CI separately exercises the configured PHP
compatibility boundaries.

The minimum-platform lane (`npm run test:minimum`, CI job **WordPress minimum
integration**, also part of the release workflow) runs Plugin Check and
`tests/e2e/wordpress.pw.js` against the plugin's declared WordPress and PHP
minimums; `scripts/wp-env.sh` starts `.wp-env.minimum.json` on them. The script
fails when the running site reports other versions, and `npm run check:docs`
fails when a declaration differs or is below the base minimum
([platform minimum](../development/versions.md#platform-minimum)).

Plugin Check and the WordPress E2E suite are the only browser-level checks that
depend on the WordPress version. They therefore run at both ends of the
supported range: on the declared minimum and on the current release. The
responsive and accessibility suites render `src/render.php` with the PHP of the
pinned Composer image and the unit-test stubs, without WordPress. The source
gate and the Vitest Browser Mode component tests also do not use WordPress.
These checks run once, in the complete gate. Concrete values and their sources are in the
[version matrix](../development/versions.md).
