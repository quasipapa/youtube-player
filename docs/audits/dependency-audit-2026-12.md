---
scope: project
---

# Dependency audit, December 2026

Audit date: 20 December 2026.

Unless stated otherwise, versions and advisory dispositions in this record
describe the state on the audit date.

## Trigger and scope

Four Dependabot alerts remained open after the Dependabot updates #164, #165
and #167 to #170 and the `katex` override update #172. This audit assesses each
of them and reviews the remaining `overrides` entries. It continues the
[dependency audit for issue #147](dependency-audit-147.md).

## Conclusion

| Topic | Assessment |
| --- | --- |
| Overall risk | None identified for the shipped plugin. All four alerts concern development packages that are not part of the release ZIP. |
| Fixed | Alert 71, by an in-range lockfile update |
| Residual risk | Alerts 75, 77 and 79: no patched version exists in the declared ranges, and the vulnerable functions are not called in this project |
| Overrides | No entry added or removed; each remaining entry is still needed |

## Open Dependabot alerts

| Alert | Advisory | Severity | Package and installed version | Disposition |
| ---: | --- | --- | --- | --- |
| 71 | GHSA-3924-r96c-gp9w | low | `minimatch` 11.0.9 | Fixed: 11.0.19 |
| 75 | GHSA-c859-jr93-m5j4 | medium | `minimatch` 9.0.9 | Dismiss as not used |
| 77 | GHSA-c6wh-w8c3-cv3g | medium | `glob` 10.5.0, 7.2.3 | Dismiss as not used |
| 79 | GHSA-4x64-245j-54h4 | medium | `css-what` 6.2.2 | Dismiss as not used |

The dismissals use the GitHub reason "vulnerable code is not actually used" and
need the maintainer's approval.

## Decisions and mitigations

### Alert 71: `minimatch` below `markdownlint-cli`

`markdownlint-cli` 0.50.1 declares `minimatch` ~11.0.9. The lockfile entry was
refreshed within that range to 11.0.19, which no known advisory affects. Its
dependency `@isaacs/nonrecursive-glob-match` moved from 1.1.0 to 1.1.9.

### Alerts 75 and 77: `glob` and `minimatch` below `rimraf`

`@wordpress/env` 12.3.0 depends on `rimraf` ^5.0.10, which brings `glob` 10.5.0
and `minimatch` 9.0.9. The newest release, 12.4.1, still declares that range.
The fixes are `glob` 14.0.6 and `minimatch` 11.0.8.

`rimraf` 5 calls `glob` only when its `glob` option is set. No `rimraf` call in
`@wordpress/env` sets it, so neither the `ignore` option of `glob` nor
`minimatch.escape()` is reached.

An override to `rimraf` 6.1.5, which uses `glob` 15, would remove this path.
It was not added: it would replace the package that deletes wp-env directories
with another major version, to fix code that does not run. It would also leave
alert 77 open because of the second `glob` copy.

Revisit when `@wordpress/env` moves to a `rimraf` that uses a patched `glob`.

### Alert 77: `glob` below `npm-packlist`

`@wordpress/scripts` 37.3.0 depends on `npm-packlist` ^3.0.0, which brings
`glob` 7.2.3. The newest release, 38.0.1, still declares that range.
`npm-packlist` calls `glob` without the vulnerable `ignore` option. Only
`wp-scripts plugin-zip` loads it, and this project builds its ZIP with
`scripts/build-zip.sh` instead.

Revisit when `@wordpress/scripts` uses an `npm-packlist` without `glob` 7, or
when the project starts to use `wp-scripts plugin-zip`.

### Alert 79: `css-what` below `svgo`

`@wordpress/scripts` depends on `cssnano` ^6.0.1, which brings `svgo` 3.3.5,
`css-select` 5.2.2 and `css-what` 6.2.2. The fix is `css-what` 8.1.0, two major
versions above the declared range.

The advisory concerns applications that write untrusted selectors back into a
stylesheet. `svgo` and `css-select` parse selectors but never call
`css-what`'s `stringify()`. `svgo` also runs only for SVG data URIs in CSS.
The project's style sheets and the built CSS contain none.

Revisit when `@wordpress/scripts` uses a `cssnano` that brings `css-what` 8.1.0
or later, or when the project's style sheets embed SVG from an untrusted source.

## Follow-up: auto-dismissed alerts with an in-range fix

GitHub had closed these alerts automatically through its preset rule for
development dependencies. `npm audit` still reported them. All updates stay
within the declared ranges; `package.json` is unchanged.

| Alert | Advisory | Severity | Package | Result |
| ---: | --- | --- | --- | --- |
| 70 | GHSA-hvp5-3mrg-q5hg | high | `http-proxy-middleware` 4.2.1 | Fixed: 4.2.2 |
| 72, 74 | GHSA-37g9-w4hg-h9qr | high | `ws` 8.21.0, 7.5.13 | Fixed: 8.23.2, 7.5.16 |
| 83, 84 | GHSA-rfgr-cjwv-66j6 | medium | `semver` 7.8.5, 6.3.1 | Fixed: 7.8.6, 6.3.2 |

`@php-wasm/node` and `@php-wasm/xdebug-bridge` pin `ws` exactly. The
`@php-wasm/*` and `@wp-playground/*` packages below `@wordpress/env` therefore
moved from 3.1.61 to 3.1.71.

This also meets the revisit criterion for `isomorphic-git` in the
[dependency audit for issue #147](dependency-audit-147.md). The source maps of
`@wp-playground/storage` 3.1.71 name the bundled version 1.44.19, which no known
advisory affects. The reason for dismissing alerts 61, 63, 66, 67 and 68 no
longer applies, because the vulnerable version is gone.

`npm ci`, `npm ls --all` and `npm run test:local` pass, and the release ZIP is
still byte-identical to the published v0.2.0. `npm audit` reports 12 moderate
findings and none of high severity.

## Overrides review

| Entry | Why it is needed | Remove when |
| --- | --- | --- |
| `@wordpress/scripts` → `markdownlint-cli: $markdownlint-cli` | `@wordpress/scripts` 37.3.0 declares `markdownlint-cli` ^0.49.1, whose `smol-toml` and `js-yaml` ranges are vulnerable | `@wordpress/scripts` declares a `markdownlint-cli` whose dependency ranges exclude the advisories |
| `micromark-extension-math` → `katex` 0.19.0 | `micromark-extension-math` 3.1.0 declares `katex` ^0.16.0 | `micromark-extension-math` allows `katex` 0.18.2 or later |
| `qs` 6.16.2 | `express` 4.22.2, below `@wp-playground/cli`, declares `qs` ~6.15.1 | No consumer declares a range that resolves to `qs` 6.16.0 or older |
| `serialize-javascript` 7.1.4 | `copy-webpack-plugin` 14.0.0, through `@wordpress/scripts`, declares ^7.0.3, which still allows vulnerable versions | `@wordpress/scripts` uses a `copy-webpack-plugin` that requires `serialize-javascript` 7.1.3 or later |

## Verification records

| Check | Result |
| --- | --- |
| `npm ci`, `npm ls --all` | Succeed; no invalid or missing entries |
| GitHub Advisory Database | No advisory affects `minimatch` 11.0.19 |
| `npm run test:local` | Passed: source gate, Plugin Check without errors, 36 PHPUnit, 75 Vitest, 38 Playwright and 12 browser unit tests |
| Release ZIP compared with the published v0.2.0 | Byte-identical; SHA-256 `5d877d685bbc289b6b97e16ea70024c6ecafcbaa3e3b9ddf414e1c0695101787` |
