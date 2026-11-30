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
- `scripts/ci.test.mjs`: Node test runner checks classification and gate failure
  behavior, real Git rename diffs, Markdown parsing, version mismatch rejection,
  the CI concurrency rule and temporary ZIP corruption/content fixtures. Run with `npm run test:ci`;
  only Node.js, Git and Python are needed.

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
skipped. See [release acceptance](../operations/releases.md#github-releases).
The registered Release workflow can be dispatched against the implementation
branch before merge; inspect that run's publication step to confirm it skipped.

Plugin Check runs only against staged production files. Narrow exemptions are
recorded in its script/configuration and cover block API version 2, the GitHub
update URI, the YouTube name and explicit bundled translation loading. The
block deliberately stays on API version 2 until
[issue #133](https://github.com/quasipapa/youtube-player/issues/133) decides on
version 3. Other warnings or errors require investigation.

The integration site uses the configured WordPress and PHP test versions: the
current WordPress release declared as `Tested up to` in `readme.txt`, with a
maintained PHP version. `npm run check:docs` fails when the integration version
and `Tested up to` differ. CI separately exercises the configured PHP
compatibility boundaries.

The minimum-platform lane (`npm run test:minimum`, CI job **WordPress minimum
integration**, also part of the release workflow) runs Plugin Check and
`tests/e2e/wordpress.pw.js` against the declared WordPress and PHP minimums from
`.wp-env.minimum.json`. The script fails when the running site reports other
versions, and `npm run check:docs` fails when the configuration drifts from the
declared minimums.

Plugin Check and the WordPress E2E suite are the only browser-level checks that
depend on the WordPress version. They therefore run at both ends of the
supported range: on the declared minimum and on the current release. The
responsive and accessibility suites render `src/render.php` with the PHP of the
pinned Composer image and the unit-test stubs, without WordPress. The source
gate and the Vitest Browser Mode component tests also do not use WordPress.
These checks run once, in the complete gate. Concrete values and their sources are in the
[version matrix](../development/versions.md).
