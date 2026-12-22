=== YouTube Playlist Player ===
Contributors: quasipapa
Tags: youtube, playlist, video, block, privacy
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 8.0
Stable tag: 0.2.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html

A privacy-aware Gutenberg block for embedding and navigating YouTube playlists.

== Description ==

YouTube Playlist Player provides a Gutenberg block for a public YouTube playlist.
Playlist input and privacy controls are available in the block settings sidebar,
and the editor displays a preview for valid input. Full navigation is being added
incrementally.

Version 0.2.1 is an Alpha release. It is under active development and is not
intended as a promise of production readiness. Review the privacy, accessibility
and compatibility documentation before using it on a public site.

== Installation ==

Download the installable package from the GitHub Releases page. Development
setup and release documentation are available in the GitHub repository.

== Frequently Asked Questions ==

= Does the plugin contact YouTube immediately? =

The plugin uses a local consent placeholder by default and only loads YouTube
resources after visitor interaction. Site owners can disable this built-in gate
for an individual block when an external content blocker provides the required
protection. A valid playlist loads a youtube-nocookie.com preview in the editor.

== Changelog ==

= 0.2.1 =

* Tested up to WordPress 7.2.
* The plugin ZIP contains `CHANGELOG.md` with every release. `readme.txt`
  shows only the current release.
* No changes to the block, its stored attributes, markup or privacy behavior.

Older releases are listed in CHANGELOG.md.
