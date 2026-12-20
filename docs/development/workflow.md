# Development workflow

## Source changes

The editable sources are:

- JavaScript, SCSS and block metadata in `src/`
- PHP helpers in `includes/`
- plugin bootstrap behavior in `yt-playlist-player.php`
- the editor-preview controller in `assets/js/editor-preview-controller.js`

Generate optimized production assets with:

```bash
npm run build
```

Expected result: `wp-scripts` exits successfully. It copies the block metadata
and PHP render template to `build/`. It also writes the compiled JavaScript,
CSS and asset metadata there.

For continuous rebuilding during development, run:

```bash
npm start
```

Expected result: `wp-scripts` performs an initial development build, watches the
source files and rebuilds after changes. The process remains active until it is
stopped, for example with `Ctrl+C`.

Never edit `build/` directly.

## Quality gates

Use focused checks after editing or generating code:

```bash
npm run format:check
npm run lint:js
npm run lint:css
npm run lint:php
npm run test:js
npm run test:php
npm run check:docs
```

| Command | Expected result |
| --- | --- |
| `npm run format:check` | All files supported by the shared formatter already match its rules |
| `npm run lint:js` | ESLint reports no errors in `src/` or `assets/js/` |
| `npm run lint:css` | Stylelint reports no errors in the SCSS sources |
| `npm run lint:php` | PHP syntax, WordPress Coding Standards and checks against the declared PHP minimum pass |
| `npm run test:js` | All jsdom Vitest suites pass through `wp-scripts test-unit-js` |
| `npm run test:js:browser` | Vitest Browser Mode suites pass in real Chromium |
| `npm run test:php` | All PHPUnit suites pass |
| `npm run check:docs` | Local Markdown targets and fragments exist, and stable documentation IDs are unique |
| `npm run test:ci` | Classification, gate, Markdown and delivery contracts pass without Docker or WordPress |
| `npm run check:versions` | Plugin, package and readme versions and license metadata agree |
| `npm run check:package` | Built ZIP has required allowlisted contents and a matching SHA-256 checksum |

Apply supported automatic fixes with:

```bash
npm run format
npm run format:php
```

Expected result: the commands rewrite supported files in place. The first
command applies the shared formatter and automatically fixable SCSS rules. The
second applies WordPress PHP formatting rules. Review the resulting diff and
run the focused checks again because not every lint problem can be fixed
automatically.

With the development site running, execute the combined source gate before
review:

```bash
npm run check
```

Expected result: formatting, JavaScript, CSS, PHP, PHPUnit, Vitest and
translation reproducibility checks pass. JavaScript tests use the project-owned
`vitest.config.mjs`. The command also
refreshes the production assets in `build/`. It includes documentation and CI
contract checks. Documentation is validated for every CI change class; see
[CI classes and overrides](../operations/ci.md#change-classes-and-jobs).

For code, test, dependency or delivery changes, run the complete local gate:

```bash
npm run test:local
```

Expected result:

- locked Composer dependencies are installed
- the isolated WordPress environment from `.wp-env.test.json` is started
- `npm run check` passes
- Plugin Check accepts the staged production files
- all Playwright suites pass against the isolated WordPress site
- any temporary Playwright container created by the script is removed on exit
- the WordPress test environment is stopped; its stored site data is retained
  for the next start

When the gate fails, the WordPress test environment is left running at
<http://localhost:8889> for inspection, and the script prints a reminder. Stop
it with `npm run env:test:stop` when it is no longer needed. To keep the
environment running after a successful run as well, set `YTPP_KEEP_WP_ENV=1`.

Every `wp-env` call in the project, including the `env:*` npm scripts, goes
through `scripts/wp-env.sh`. It keeps the environment state in `.wp-env-home/`
inside the repository unless `WP_ENV_HOME` is set, so environments started by a
gate can be inspected and stopped with the npm scripts.

For changes to the editor script, block registration, build tooling,
dependencies or the declared platform minimum, also run the minimum-platform
lane. CI runs it for every `full` change:

```bash
npm run test:minimum
```

Expected result:

- the production assets are built
- the isolated WordPress environment from `.wp-env.minimum.json` is started and
  reports the declared WordPress and PHP minimums; any other version fails the
  lane
- Plugin Check accepts the staged production files on that site
- `tests/e2e/wordpress.pw.js` passes against that site
- any temporary Playwright container created by the script is removed on exit
- the minimum environment is stopped; its stored site data is retained

The complete gate runs the same two WordPress-dependent checks on the current
WordPress release, plus the WordPress-independent responsive and accessibility
suites. As with the complete gate, a failed run leaves the
environment running at <http://localhost:8890> for inspection, and `YTPP_KEEP_WP_ENV=1`
keeps it running after success. Stop it with `npm run env:minimum:stop`.

Expected result: the command stops the test containers. It retains the test
site's stored data for the next start.

## Translations

English source strings use the `yt-playlist-player` text domain. The editable
German catalog is `languages/yt-playlist-player-de_DE.po`. POT, MO and JSON
catalogs are generated.

Update the catalogs after changing a source string. The command needs Docker but
no running WordPress site:

```bash
npm run i18n:generate
```

Expected result:

- `languages/yt-playlist-player.pot` reflects the current English source strings
- `languages/yt-playlist-player-de_DE.po` is merged with the updated POT file
- the German MO and JavaScript JSON catalogs are regenerated

Review and complete the German `msgstr` values in
`languages/yt-playlist-player-de_DE.po`. Then regenerate the compiled catalogs
and verify reproducibility:

```bash
npm run i18n:generate
npm run i18n:check
```

Expected result: MO and JSON files contain the reviewed translations. The check
regenerates all catalogs in a temporary directory and finds no difference from
the files in `languages/`.

Commit the PO file together with the generated POT, MO and JSON catalogs. Do not
edit the generated files by hand.

## Change completion

Keep behavior, requirements, decisions, tests and operational instructions in
the same change. Answer the documentation-impact questions in the pull request
template. Update [traceability](../traceability.md) when relationships change.

### Stacked pull requests

A pull request may target another feature branch when it depends on that change.
Deleting a base branch through the API or a merge command closes the pull
requests that target it instead of retargeting them. Merge a stack bottom-up:

1. Retarget the dependent pull request to `main` (`gh pr edit <n> --base main`
   or the GitHub UI) before merging the base pull request.
2. Merge the base pull request. GitHub then deletes its branch automatically
   (see [merging](../operations/ci.md#merging-and-main-verification)); step 1
   ensures that no open pull request still targets it.

Bring the dependent branch up to date with a merge from `main`; rebasing it
would require a force-push.

Start work on new behavior with an identified requirement. Record a
consequential technical choice as an ADR. Ideas without commitment belong in
[ideas](../ideas.md). Scheduled outcomes belong in the
[roadmap](../roadmap.md).

Generated runtime assets required by a release must be reproducible from source.
When the version changes, these declarations must agree:

- `package.json`
- the plugin header in `yt-playlist-player.php`
- the `YTPP_VERSION` constant
- `readme.txt`

The release tag uses the same version with a leading `v`.
