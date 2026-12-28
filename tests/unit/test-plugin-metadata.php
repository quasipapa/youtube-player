<?php
/**
 * Tests for the main plugin file metadata.
 *
 * @package YouTube_Playlist_Player
 */

use PHPUnit\Framework\TestCase;

/**
 * Verify the minimum platform and package metadata without booting WordPress.
 */
final class Test_Plugin_Metadata extends TestCase {
	/**
	 * The plugin exposes the version of its header and its filesystem locations.
	 *
	 * @return void
	 */
	public function test_plugin_defines_runtime_constants(): void {
		// phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Read-only local plugin file.
		$plugin = file_get_contents( YTPP_PLUGIN_DIR . 'yt-playlist-player.php' );

		$this->assertIsString( $plugin );
		$this->assertSame( 1, preg_match( '/^ \* Version:\s+(\d+\.\d+\.\d+\S*)$/m', $plugin, $header ) );
		$this->assertSame( $header[1], YTPP_VERSION );
		$this->assertSame(
			'https://example.test/wp-content/plugins/yt-playlist-player/',
			YTPP_PLUGIN_URL
		);
		$this->assertDirectoryExists( YTPP_PLUGIN_DIR );
	}

	/**
	 * The plugin registers the generated metadata directory.
	 *
	 * @return void
	 */
	public function test_plugin_registers_block_from_build_directory(): void {
		$GLOBALS['ytpp_test_registered_blocks']   = array();
		$GLOBALS['ytpp_test_inline_scripts']      = array();
		$GLOBALS['ytpp_test_textdomains']         = array();
		$GLOBALS['ytpp_test_script_translations'] = array();

		ytpp_register_block();

		$this->assertCount( 1, $GLOBALS['ytpp_test_registered_blocks'] );
		$this->assertSame(
			YTPP_PLUGIN_DIR . 'build',
			$GLOBALS['ytpp_test_registered_blocks'][0]->path
		);
		$this->assertSame(
			'yt-playlist-player-player-editor-script',
			$GLOBALS['ytpp_test_inline_scripts'][0]['handle']
		);
		$this->assertSame( 'before', $GLOBALS['ytpp_test_inline_scripts'][0]['position'] );
		$this->assertStringContainsString(
			'action=ytpp_editor_preview',
			$GLOBALS['ytpp_test_inline_scripts'][0]['data']
		);
		$this->assertSame(
			array(
				'domain'          => 'yt-playlist-player',
				'deprecated'      => false,
				'plugin_rel_path' => 'yt-playlist-player/languages',
			),
			$GLOBALS['ytpp_test_textdomains'][0]
		);
		$this->assertSame(
			array(
				'yt-playlist-player-player-editor-script',
				'yt-playlist-player-player-view-script',
			),
			array_column( $GLOBALS['ytpp_test_script_translations'], 'handle' )
		);
		foreach ( $GLOBALS['ytpp_test_script_translations'] as $translation ) {
			$this->assertSame( 'yt-playlist-player', $translation['domain'] );
			$this->assertSame( YTPP_PLUGIN_DIR . 'languages', $translation['path'] );
		}
	}
}
