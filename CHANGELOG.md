---
scope: project
---

# Changelog — YouTube Playlist Player

The only changelog of the plugin, in the format of
[releases](docs/operations/releases.md#changelog). `npm run changelog:readme`
copies the current release into `readme.txt`.

## Unreleased

- On WordPress versions before 7.1, the block no longer prevents the editor from
  showing the content in an iframe, as newer versions always do. Wide and full
  blocks can have a slightly different width in the editor. The public page is
  unchanged.

### For developers

- The block declares Block API version 3, which ends the deprecation notice of
  WordPress 6.9 and later
  ([ADR 0015](docs/architecture/decisions/0015-block-api-version-3.md)).
- wp-plugin-base v0.6.0. Its new managed documents, such as the
  [agent rules](docs/development/agent-rules.md) and the
  [reading guide](docs/reading-guide.md), replace the plugin's own copies.
- The title of the player iframe is one translatable string with the video
  position, instead of two joined strings. Its English and German text is
  unchanged.
- The PHPUnit metadata test compares `YTPP_VERSION` with the plugin header
  instead of a literal, so a release no longer has to change the test.

## 0.2.1

- Tested up to WordPress 7.2.
- The plugin ZIP contains `CHANGELOG.md` with every release. `readme.txt`
  shows only the current release.
- No changes to the block, its stored attributes, markup or privacy behavior.

### For developers

- The plugin is built on
  [wp-plugin-base](https://github.com/quasipapa/wp-plugin-base) v0.5.0. Base
  releases reach it through upgrade pull requests; see
  [ADR 0014](docs/architecture/decisions/0014-built-on-wp-plugin-base.md).

## 0.2.0

- Requires WordPress 6.6 or later. The block editor part needs the
  react-jsx-runtime script that WordPress ships from version 6.6.
- Migration: update WordPress to 6.6 or later before installing this version.
  On WordPress 6.1 to 6.5, the block could not be inserted or edited with
  version 0.1.0. Frontend output of existing posts is unaffected and needs no
  change.
- No new features and no changes to block attributes, markup or privacy
  behavior.

## 0.1.0

- Alpha release of the privacy-aware Gutenberg playlist player.
- Includes playlist parsing, availability checks, navigation, responsive sizing,
  accessibility support and consent integration.
