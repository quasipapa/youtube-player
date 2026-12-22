---
scope: project
---

# Dependency audit for issue #147

Audit date: 30 November 2026.

Unless stated otherwise, versions and advisory dispositions in this record
describe the state on the audit date.

## Trigger and scope

[Issue #147](https://github.com/quasipapa/youtube-player/issues/147) listed ten
open Dependabot alerts after the Dependabot updates #141, #146 and #144. Two
of them were caused by the project's own `overrides`, which still pinned
versions inside a vulnerable range. On 30 November 2026 the maintainer made the
audit a prerequisite for release v0.2.0
([issue #134](https://github.com/quasipapa/youtube-player/issues/134)).

The issue required each alert open at work start to be fixed, or dismissed with
a GitHub reason, a written rationale and a revisit criterion. The plugin
runtime and the release ZIP must not change, and every remaining `overrides`
entry needs a removal criterion. The work was delivered by
[pull request #150](https://github.com/quasipapa/youtube-player/pull/150).

The audit was performed on branch `feature/dependency-audit-147`, based on
`main` at commit `7b9b39d`, after a clean `npm ci` on an Ubuntu development
host with Node.js 26.13.1 and npm 11.20.0. The alert list was queried from the
GitHub API at work start.

## Conclusion

| Topic | Assessment |
| --- | --- |
| Overall risk | Low for the shipped plugin and release ZIP; every finding is in development tooling, and the release ZIP is byte-identical before and after the change. |
| Fixed | Five of eleven open alerts: `qs`, `serialize-javascript`, `smol-toml`, `js-yaml` and `katex`. For `minimatch`, every 10.x copy is replaced; one 9.x copy remains. |
| Residual risk | Five `isomorphic-git` alerts for code that `@wp-playground/storage` bundles, and `glob` 10 with `minimatch` 9 below `rimraf` 5. Neither code path runs in this project's workflows; dismissal is decided below, each with a revisit criterion. |
| Override hygiene | Six of eight `overrides` entries removed as orphaned, redundant or broken; two raised out of their vulnerable ranges; two scoped entries added. Each remaining entry has a removal criterion below. |
| `npm audit` | 29 development findings before (5 low, 22 moderate, 2 high), 9 after (8 moderate, 1 high) in exactly two dependency chains. `npm audit --omit=dev` reports zero findings before and after. |

## Dependabot alerts at work start

Eleven alerts were open. Alert 14 (`js-yaml`) had been open since
29 September 2026 but was missing from the list in issue #147.

| Alert | Advisory | Severity | Package and installed version | Fixed version or disposition |
| ---: | --- | --- | --- | --- |
| 68 | GHSA-pvh8-4vwp-j58p / CVE-2026-86017 | high | `isomorphic-git` 1.37.6 | Bundled upstream; dismiss as not used |
| 67 | GHSA-6fxm-h49m-4fg3 / CVE-2026-77355 | high | `isomorphic-git` 1.37.6 | Bundled upstream; dismiss as not used |
| 66 | GHSA-9x82-4j54-863h / CVE-2026-63476 | medium | `isomorphic-git` 1.37.6 | Bundled upstream; dismiss as not used |
| 65 | GHSA-g3hv-75wg-m249 / CVE-2026-118764 | medium | `minimatch` 10.2.6, 9.0.9 | 10.2.6 copies replaced by 11.0.10 through in-range lockfile updates; 9.0.9 below `glob` 10 remains, see below |
| 63 | GHSA-cw2g-2vwq-88w6 / CVE-2026-63478 | medium | `isomorphic-git` 1.37.6 | Bundled upstream; dismiss as not used |
| 61 | GHSA-9qw7-j9xw-fv9c / CVE-2026-63395 | high | `isomorphic-git` 1.37.6 | Bundled upstream; dismiss as not used |
| 56 | GHSA-6pq8-jhm2-2vcw / CVE-2026-110816 | medium | `qs` 6.16.0 | Override raised to 6.16.2 |
| 54 | GHSA-m5mm-p8h7-m29v / CVE-2026-115897 | low | `serialize-javascript` 7.0.5 | Override raised to 7.1.4 |
| 47 | GHSA-r4xh-jqrq-34v2 | medium | `smol-toml` 1.7.2 | Removed with `markdownlint-cli` 0.49.1; 1.9.1 remains |
| 46 | GHSA-238p-pmpm-9mq7 / CVE-2026-103923 | low | `katex` 0.16.47 | Scoped override to 0.18.11 |
| 14 | GHSA-r3ph-w7gj-g6xm | medium | `js-yaml` 5.2.3 | Removed with `markdownlint-cli` 0.49.1; 5.5.0 remains |

Three further alerts had been closed automatically by GitHub's preset rule for
low-impact development dependencies and were reviewed for completeness:

- Alert 69 (`glob`, GHSA-3g3m-2fjr-6pw4, medium): `glob` 10.5.0 below
  `rimraf` 5 remains; see the `glob` path below.
- Alert 62 (`isomorphic-git`, GHSA-96wc-2m84-2cj7, medium): same bundled code
  as the open `isomorphic-git` alerts.
- Alert 53 (`body-parser`, GHSA-27r3-jxmh-p828, high, fixed in 1.20.9): the
  in-range lockfile update to `body-parser` 1.20.9 removes it.

Each target version was checked against the GitHub Advisory Database
(`/advisories?ecosystem=npm&affects=<package>@<version>`) and had no known
advisory. The same query for `isomorphic-git@1.37.6` returned all six known
advisories, which confirmed that the query works.

## Decisions and mitigations

### `isomorphic-git` is bundled, so an override cannot fix it

`@wp-playground/storage` declares `isomorphic-git` as exactly 1.37.6. The
newest release on the audit date, 3.1.67, still pins it. Issue #147 proposed a
scoped override to 1.38.8 or later.

The package does not import `isomorphic-git` at run time. Its build bundles
the library into its own files (`isomorphic-git-internals-*.js`). The source
map lists `node_modules/isomorphic-git/index.js` as a bundled source, and no
file in `@wp-playground/*` or `@wordpress/env` imports or requires the npm
package. An override would only replace an unused copy in `node_modules`. It
would close the alerts while the executed code stayed at 1.37.6, so no
override was added.

The vulnerable operations are clone, checkout and reference resolution of git
repositories. They are reached through Playground Blueprint git resources,
which `@wordpress/env` uses only with `--runtime=playground`. The default
runtime is `docker`. No project script, CI job or wp-env configuration selects
the Playground runtime or uses Blueprints.

Decision: dismiss alerts 61, 63, 66, 67 and 68 with the GitHub reason
"vulnerable code is not actually used" and a link to this record.

Revisit when:

- `@wordpress/env` resolves a `@wp-playground/storage` release built from
  `isomorphic-git` 1.38.8 or later;
- or the project starts to use the Playground runtime or Blueprints.

### `glob` 10 and `minimatch` 9 below `rimraf`

`@wordpress/env` 12.2.0 depends on `rimraf` ^5.0.10. `rimraf` 5 depends on
`glob` ^10.3.7, and `glob` 10.5.0 on `minimatch` ^9.0.4. No patched `glob` 10
or `minimatch` 9 release exists; the fixes are `glob` 13.0.7 and
`minimatch` 11.0.1. `minimatch` 11 changes `Minimatch.set` from regular
expressions to matcher objects, which `glob` 10 relies on, so an override would
break `glob`.

`rimraf` 5 calls `glob` only when the `glob` option is set. Every `rimraf`
call in `@wordpress/env` passes literal paths without that option. The
vulnerable pattern handling is therefore loaded but not executed, and no
pattern comes from untrusted input.

Decision: keep the path. Alert 69 is already auto-dismissed. If alert 65 is
still open after this change, only because of this path, dismiss it with the
GitHub reason "vulnerable code is not actually used" and a link to this record.

Revisit when `@wordpress/env` moves to a `rimraf` that uses a patched `glob`.

### Other remediations

- `qs` and `serialize-javascript`: raised to the newest patch of the first
  fixed release line, 6.16.2 and 7.1.4.
- `minimatch` 10.2.6: updated within the declared ranges by refreshing the
  lockfile. `typescript-eslint` 8.74.0 and `@eslint/config-array` 0.23.7,
  reached through `eslint` 10.16.0 nested in `@wordpress/scripts`, require
  `minimatch` ^11. No override is needed.
- `smol-toml` and `js-yaml`: `@wordpress/scripts` 37.2.0 declares
  `markdownlint-cli` ^0.49.1, which pins `smol-toml` ~1.7.0 and `js-yaml`
  ~5.2.1. A scoped override points it at the root `markdownlint-cli` 0.50.1,
  which uses patched versions.
- `katex`: `micromark-extension-math` 3.1.0, reached through `markdownlint`,
  declares `katex` ^0.16.0. The scoped override to 0.18.11 crosses a 0.x minor
  boundary. `markdownlint` uses only the syntax extension. `katex` is loaded
  through the module's HTML export but never called. An import smoke test and
  the documentation check pass with the new version.
- `body-parser`: updated within `~1.20.5` from 1.20.6 to 1.20.9.

### Broken override found during the audit

The override `"markdownlint-cli@0.49.1": { "minimatch": "3.1.5" }` was kept
by pull request #127 as an unchanged floor. `markdownlint-cli` 0.49.1 already
imports the named ESM export of `minimatch` 10. With 3.1.5 the CLI nested in
`@wordpress/scripts` failed at start with
`SyntaxError: Named export 'minimatch' not found`. That was the same defect
that #127 fixed for 0.50. No project script calls that CLI, so the gates stayed
green. The new `@wordpress/scripts` override replaces the nested CLI, and
`npx wp-scripts lint-md-docs` works again.

### Lockfile procedure note

After the override for `@wordpress/scripts` was added,
`npm install --package-lock-only` kept the existing lock entry for the nested
`markdownlint-cli` 0.49.1. `npm ls` then reported it as `invalid`.
`npm update --package-lock-only markdownlint-cli` did not resolve it either.
Removing only that lock entry and its four nested entries, then running
`npm install --package-lock-only` again, produced a valid tree. The final
`npm ls --all` reports no invalid or missing entries.

## Overrides review

Removed entries:

| Entry | Reason for removal |
| --- | --- |
| `adm-zip` 0.6.1 | Redundant: `@wordpress/env` and `@wordpress/scripts` now declare `^0.6.1` themselves |
| `linkify-it` 6.1.0 | Redundant: `markdown-it` 15.0.3 declares `^6.1.0` |
| `markdown-it` 15.0.3 | Redundant once `markdownlint-cli` 0.49.1 is replaced; remaining consumers declare 15.0.3 |
| `markdownlint-cli@0.49.1` → `minimatch` 3.1.5 | Broken (see above) and superseded by the `@wordpress/scripts` override |
| `markdownlint-cli@0.50.0` → `minimatch` 11.0.9 | Orphaned since #144: `markdownlint-cli` 0.50.1 requires `minimatch` ~11.0.9 itself |
| `sockjs` → `uuid` 11.1.1 | Orphaned: `sockjs` is no longer in the dependency tree |

Remaining entries and removal criteria:

| Entry | Why it is needed | Remove when |
| --- | --- | --- |
| `@wordpress/scripts` → `markdownlint-cli: $markdownlint-cli` | `@wordpress/scripts` 37.2.0 declares `markdownlint-cli` ^0.49.1, whose `smol-toml` and `js-yaml` ranges are vulnerable | `@wordpress/scripts` declares a `markdownlint-cli` whose dependency ranges exclude the advisories |
| `micromark-extension-math` → `katex` 0.18.11 | `micromark-extension-math` 3.1.0 declares `katex` ^0.16.0 | `micromark-extension-math` allows `katex` 0.18.2 or later |
| `qs` 6.16.2 | `express` 4.22.2, pinned exactly by `@wp-playground/cli`, declares `qs` ~6.15.1 | No consumer declares a range that resolves to `qs` 6.16.0 or older |
| `serialize-javascript` 7.1.4 | `copy-webpack-plugin` 10.2.4, through `@wordpress/scripts`, declares ^6.0.0 | `@wordpress/scripts` uses a `copy-webpack-plugin` that requires `serialize-javascript` 7.1.3 or later |

The `$markdownlint-cli` reference keeps the nested CLI on the root
`devDependencies` version, so a Dependabot update of the `markdown-tooling`
group moves both copies together.

## Verification records

| Check | Result |
| --- | --- |
| `npm ci` | Succeeds from the updated lockfile |
| `npm ls --all` | Exit code 0; no invalid or missing entries |
| `npm audit` | 9 findings (8 moderate, 1 high), only in the `@wp-playground/*` → bundled `isomorphic-git` and `rimraf` → `glob` → `minimatch` 9 chains |
| `npm audit --omit=dev` | 0 vulnerabilities |
| `npm run check` | Passed (documentation, CI contract, format, lint, PHP and JavaScript unit tests, i18n, build). `i18n:check` needs a running development environment (`npm run env:start`). |
| `npm run test:local` | Passed: source gate against the test environment, Plugin Check without errors, 38 Playwright tests and 12 browser unit tests. Plugin Check repeats an existing warning about the `readme.txt` short description being longer than 150 characters; `readme.txt` is unchanged by this audit. |
| `npm run test:minimum` | Passed against WordPress 6.6.12 and PHP 8.0 |
| `npx markdownlint '**/*.md' --ignore node_modules --ignore vendor --ignore test-results` | Passed |
| `npx wp-scripts lint-md-docs README.md docs/index.md` | Passed; failed before this change |
| `npm run plugin:zip`, `sha256sum --check`, `npm run check:package` | Passed; 22 files in the allowlist |
| Release ZIP compared with `main` | Byte-identical; SHA-256 `52866301bac94078f82e484e8cd23462dde1b13d60ca65bf93fb8e9086069b73` for both builds |

The lockfile changes are confined to development packages: the
`typescript-eslint` 8.74.0 family, `eslint` 10.16.0 and `@eslint/config-array`
0.23.7 nested in `@wordpress/scripts`, `minimatch` 11.0.10, `body-parser`
1.20.9, `katex` 0.18.11, `qs` 6.16.2 and `serialize-javascript` 7.1.4. The
nested `markdownlint-cli` 0.49.1 subtree was removed. No direct dependency
in `devDependencies` changed.
