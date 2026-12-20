# Project version matrix

This matrix is the central human-readable overview of current platform,
development, test and CI versions. The linked executable configuration remains
authoritative. `npm run check:docs` verifies the concrete values against those
sources and against technical references that must remain synchronized.

| Concern | Current value | Applies to | Authoritative configuration |
| --- | --- | --- | --- |
| Supported WordPress minimum | `6.6` | Installed plugin runtime | Plugin header and `readme.txt` |
| Supported PHP minimum | `8.0` | Installed plugin runtime and compatibility analysis | `composer.json`, plugin header and `readme.txt` |
| Node.js minimum and CI selection | `24.22.3` | Local development, CI and release workflow | `package.json` and workflow `NODE_VERSION` |
| npm minimum | `11.16.0` | Local development | `package.json` |
| Composer | `2.9.5` | Local container commands and CI PHP jobs | `scripts/composer.sh` and `.github/workflows/ci.yml` |
| WP-CLI for translation catalogs | `2.12.0` | `npm run i18n:generate` and `npm run i18n:check` | `scripts/i18n.sh` |
| Playwright | `1.66.0` | Browser test package, server and container image | `package.json` and `scripts/playwright-server.sh` |
| Daily WordPress | Current stable release when provisioned | Local manual development | `.wp-env.json` |
| Daily PHP | `8.3` | Local manual development | `.wp-env.json` |
| Integration WordPress | `7.1` | Isolated WordPress, browser and Plugin Check tests on the current release | `.wp-env.test.json`; must equal `Tested up to` in `readme.txt` |
| Integration PHP | `8.3` | Isolated WordPress, browser and Plugin Check tests | `.wp-env.test.json` |
| Minimum integration WordPress | `6.6` | Plugin Check and WordPress E2E against the declared minimum | `.wp-env.minimum.json`; must equal the supported WordPress minimum |
| Minimum integration PHP | `8.0` | Plugin Check and WordPress E2E against the declared minimum | `.wp-env.minimum.json`; must equal the supported PHP minimum |
| CI PHP matrix | `8.0, 8.3` | PHP lint and unit jobs | `.github/workflows/ci.yml` |
| GitHub runner | `ubuntu-24.04` | CI and release jobs | GitHub workflow `runs-on` values |

The matrix lists a version when at least one of these applies:

- it defines the supported platform (WordPress, PHP);
- it is declared in more than one place, so `npm run check:docs` must keep the
  places in agreement (for example Node.js, Playwright, Composer);
- it selects a runtime or container environment (wp-env, CI runners, PHP
  matrix).

Other npm and Composer dependencies are not listed. Their authoritative versions
are `package.json`, `composer.json` and the lockfiles; updating them changes this
matrix only when one of the criteria above starts to apply.

Exact values remain in requirements or ADRs when they are part of a supported
platform contract or recorded decision. Dated audit records preserve the values
observed during that audit. Other current documentation links to this matrix
instead of copying version numbers.

When a version changes, update its authoritative configuration, every coupled
technical reference and this matrix in the same change. Follow the
[intentional dependency update procedure](setup.md#intentional-dependency-updates)
and run `npm run check:docs` before review.
