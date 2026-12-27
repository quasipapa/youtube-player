---
scope: project
---

# Development architecture

What the plugin's own sources are responsible for. Which files are sources, how
they are built and which files are generated is described in the
[development workflow](../development/workflow.md#source-changes).

PHP (`yt-playlist-player.php`, `includes/`, `src/render.php`) owns:

- registration
- authenticated editor endpoints
- parsing shared with server rendering
- dynamic markup

JavaScript (`src/`, `assets/js/editor-preview-controller.js`) owns:

- editor interaction
- per-instance browser state

SCSS (`src/`) owns plugin presentation.

Unit, WordPress/browser and manual test layers exercise the same observable
contract; see the [test strategy](../testing/strategy.md) and the plugin's
[automated suites](../testing/automated.md).

wp-plugin-base manages the delivery:

- [CI](../operations/ci.md#overview): jobs, gate and the CI artifact, with a
  diagram that includes the release.
- [Releases](../operations/releases.md): building and checking the ZIP, and its
  publication.
