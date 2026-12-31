---
scope: project
---

# Dependency audit, Dependabot alert 96

Audit date: 31 December 2026.

Versions and advisory dispositions in this record describe the state on the
audit date.

## Trigger and scope

Dependabot alert 96, [GHSA-25qv-j4h4-x525](https://github.com/advisories/GHSA-25qv-j4h4-x525)
(high), reports `ws` 8.0.0 up to but excluding 8.23.4. The lockfile contained
8.23.2, a development package. `npm audit` also reported
[GHSA-8862-65x6-997w](https://github.com/advisories/GHSA-8862-65x6-997w) for
the same copy, with the same fix.

`@php-wasm/node` and `@php-wasm/xdebug-bridge` 3.1.71, below `@wordpress/env`
through `@wp-playground/cli`, pin `ws` to exactly 8.23.2. The newest
`@php-wasm/node`, 3.1.73, has the same pin, so no update of a parent package
helps, and the Dependabot update run failed.

## Conclusion

| Topic | Assessment |
| --- | --- |
| Shipped plugin | Not affected: `ws` is a development package and not part of the release ZIP |
| Alert 96 | Fixed in the lockfile: `ws` 8.23.4 |
| Reachability | `wp-env` uses Playground only when its runtime option selects it (`--runtime=playground`). This project does not, so CI does not exercise `ws` inside Playground. |

## Decision

Both packages import `ws` and do not bundle it (published 3.1.71 packages
inspected), so an override is effective. Two scoped overrides raise their `ws`
to 8.23.4.

Waiting for a new `@php-wasm` release would leave the alert open. Dismissing it
was not chosen, because a compatible patch release exists.

## Overrides entries

| Entry | Why it is needed | Remove when |
| --- | --- | --- |
| `@php-wasm/node` → `ws` 8.23.4 | Pins `ws` 8.23.2 | `@wordpress/env` brings `@php-wasm` packages that require `ws` 8.23.4 or later, or `npm explain ws` shows that the entry no longer applies |
| `@php-wasm/xdebug-bridge` → `ws` 8.23.4 | Pins `ws` 8.23.2 | Same as above |

## Verification records

| Check | Result |
| --- | --- |
| `npm ci --ignore-scripts` | Succeeds; lockfile unchanged |
| `npm ls --all` | Succeeds; no invalid or missing entry |
| `npm explain ws` | Only 8.23.4 and 7.5.16 are installed |
| `npm audit` | No finding for `ws` |
| Import of `@php-wasm/node` and `@php-wasm/xdebug-bridge` | Both succeed |
| PHP checks, translation check, `test:local`, `test:minimum` | Not run locally; left to the CI gate |
