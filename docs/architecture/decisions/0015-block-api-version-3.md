---
scope: project
---

# ADR 0015: Declare Block API version 3

- Status: Accepted
- Date of decision: 2026-12-28
- Evidence: [issue #133](https://github.com/quasipapa/youtube-player/issues/133)
  with the [spike result](https://github.com/quasipapa/youtube-player/issues/133#issuecomment-8135634797);
  decided by the maintainer
- Affected requirements: [NFR-001](../../requirements/quality.md#nfr-001),
  [FR-004](../../requirements/product.md#fr-004),
  [NFR-PRIV-008](../../requirements/privacy.md#nfr-priv-008)

## Context

The block declared API version 2, because version 3 needs WordPress 6.3 and the
plugin once supported older versions. Since
[ADR 0009](0009-wordpress-6-6-minimum.md), version 3 is available on every
supported version.

Version 3 tells WordPress that a block works in an iframed editor canvas. Since
WordPress 7.1 the post editor is
[always iframed](https://make.wordpress.org/core/2026/08/03/iframed-editor-changes-in-wordpress-7-1/),
regardless of the declared version, so version 2 no longer keeps the block out
of the iframe. WordPress reports version 2 as deprecated since 6.9.

The spike compared versions 2 and 3 on WordPress 6.6 and 7.2. The preview, the
availability check, the consent reset and the checked editor styles behaved the
same. The nested preview keeps its HTTP referrer because of
[ADR 0004](0004-same-origin-editor-preview.md). The availability check is not
affected: its frame is in the block settings, outside the canvas.

## Decision

Declare `"apiVersion": 3` in `src/block.json`. The editor component must work in
an iframed and in a non-iframed canvas. The WordPress E2E suite verifies the
preview and the availability check in the iframed canvas at both ends of the
supported range.

## Alternatives considered

- Stay on version 2: WordPress 7.1 and later iframe the editor anyway, and the
  deprecation notice stays.
- Wait until WordPress removes version 2: no date is announced, and the change
  would then be urgent instead of planned.

## Consequences

On WordPress versions before 7.1, the editor can now render its canvas in an
iframe. Meta boxes or blocks of other plugins with an older API version can
still prevent that. The width of wide and full blocks in the editor can differ
slightly from before, because the canvas is then a document of its own.

The deprecation notice disappears. Plugin Check passes without ignoring
`block_api_version_too_low`; wp-plugin-base owns that exemption, and
[wp-plugin-base#69](https://github.com/quasipapa/wp-plugin-base/issues/69)
proposes its removal. The non-iframed canvas and WordPress versions between the
minimum and the current release have no automated editor test.
