=== YouTube Playlist Player ===
Contributors: quasipapa
Tags: youtube, playlist, video, block, privacy
Requires at least: 6.6
Tested up to: 7.1
Requires PHP: 8.0
Stable tag: 0.2.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html

A privacy-aware Gutenberg block for embedding and navigating YouTube playlists.

== Description ==

YouTube Playlist Player provides a Gutenberg block for a public YouTube playlist.
Playlist input and privacy controls are available in the block settings sidebar,
and the editor displays a preview for valid input. Full navigation is being added
incrementally.

Version 0.2.0 is an Alpha release. It is under active development and is not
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

= 0.2.0 =

* Requires WordPress 6.6 or later. The block editor part needs the
  react-jsx-runtime script that WordPress ships from version 6.6.
* Migration: update WordPress to 6.6 or later before installing this version.
  On WordPress 6.1 to 6.5, the block could not be inserted or edited with
  version 0.1.0. Frontend output of existing posts is unaffected and needs no
  change.
* No new features and no changes to block attributes, markup or privacy
  behavior.

= 0.1.0 =

* Alpha release of the privacy-aware Gutenberg playlist player.
* Includes playlist parsing, availability checks, navigation, responsive sizing,
  accessibility support and consent integration.
