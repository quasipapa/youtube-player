const { test, expect } = require( '@playwright/test' );

const baseURL = process.env.WP_E2E_BASE_URL;
const playlistId = 'PLpGa2TIfKL3ESCccL_giri9ZdFI0QLK_I';

const youtubeRequest =
	/^https:\/\/([^/]+\.)?(youtube\.com|youtube-nocookie\.com|googlevideo\.com)\//;

// Reports the playlist as available, like the YouTube IFrame API does for a
// playlist with items.
const iframeApiDouble = `
	window.YT = {
		Player: function ( iframe, options ) {
			const target = { getPlaylist: () => [ 'video-one' ] };
			setTimeout( () => options.events.onReady( { target } ), 0 );
		},
	};
	window.onYouTubeIframeAPIReady();
`;

async function openNewPost( page ) {
	await page.goto( `${ baseURL }/wp-login.php` );
	// WordPress focuses the username field 200 ms after the page loads. Filling
	// in the password at that moment would put it into the username field.
	await expect( page.locator( '#user_login' ) ).toBeFocused();
	await page.locator( '#user_login' ).fill( 'admin' );
	await page.locator( '#user_pass' ).fill( 'password' );
	await Promise.all( [
		page.waitForURL( /wp-admin/ ),
		page.locator( '#wp-submit' ).click(),
	] );

	await page.goto( `${ baseURL }/wp-admin/post-new.php` );
	await page.waitForFunction( () =>
		Boolean( window.wp?.blocks && window.wp?.data?.select( 'core/editor' ) )
	);
}

test.describe( 'WordPress editor and frontend integration', () => {
	test.skip(
		! baseURL,
		'Set WP_E2E_BASE_URL to run against the isolated WordPress test instance.'
	);

	test( 'stores block attributes and renders the privacy gate', async ( {
		page,
	} ) => {
		const externalRequests = [];
		page.on( 'request', ( request ) => {
			const host = new URL( request.url() ).hostname;
			if (
				host.includes( 'youtube.com' ) ||
				host.includes( 'youtube-nocookie.com' ) ||
				host.includes( 'googlevideo.com' )
			) {
				externalRequests.push( request.url() );
			}
		} );

		await openNewPost( page );

		const saved = await page.evaluate(
			async ( attributes ) => {
				const block = window.wp.blocks.createBlock(
					'yt-playlist-player/player',
					attributes
				);
				window.wp.data
					.dispatch( 'core/block-editor' )
					.resetBlocks( [ block ] );
				window.wp.data.dispatch( 'core/editor' ).editPost( {
					title: 'Automated playlist player test',
					status: 'publish',
				} );
				await window.wp.data.dispatch( 'core/editor' ).savePost();
				return {
					id: window.wp.data
						.select( 'core/editor' )
						.getCurrentPostId(),
					permalink: window.wp.data
						.select( 'core/editor' )
						.getPermalink(),
				};
			},
			{
				playlistId,
				playlistTitle: 'Automated playlist',
				showPlaylistTitle: true,
				requireConsent: true,
				aspectRatio: '4:3',
			}
		);

		expect( saved.id ).toBeGreaterThan( 0 );
		await page.goto(
			`${ baseURL }/wp-admin/post.php?post=${ saved.id }&action=edit`
		);
		await page.waitForFunction(
			() =>
				window.wp?.data?.select( 'core/block-editor' )?.getBlocks()
					.length > 0
		);
		const attributes = await page.evaluate(
			() =>
				window.wp.data.select( 'core/block-editor' ).getBlocks()[ 0 ]
					.attributes
		);
		expect( attributes ).toMatchObject( {
			playlistId,
			playlistTitle: 'Automated playlist',
			showPlaylistTitle: true,
			requireConsent: true,
			aspectRatio: '4:3',
		} );

		await page.close();
		externalRequests.length = 0;
		const frontendPage = await page.context().newPage();
		frontendPage.on( 'request', ( request ) => {
			const host = new URL( request.url() ).hostname;
			if (
				host.includes( 'youtube.com' ) ||
				host.includes( 'youtube-nocookie.com' ) ||
				host.includes( 'googlevideo.com' )
			) {
				externalRequests.push( request.url() );
			}
		} );

		await frontendPage.goto( saved.permalink );
		await expect(
			frontendPage.getByText( 'Automated playlist', { exact: true } )
		).toBeVisible();
		await expect(
			frontendPage.getByRole( 'button', {
				name: 'Load YouTube playlist',
			} )
		).toBeVisible();
		await expect( frontendPage.locator( '.ytpp-player' ) ).toHaveAttribute(
			'style',
			/--ytpp-aspect-ratio:1\.333/
		);
		expect( externalRequests ).toEqual( [] );
		expect(
			await frontendPage.locator( '.ytpp-player iframe' ).count()
		).toBe( 0 );
	} );

	test( 'previews and checks a playlist in the iframed editor canvas', async ( {
		page,
	} ) => {
		const requests = [];
		await page.route( youtubeRequest, ( route ) => {
			const url = new URL( route.request().url() );
			requests.push( url.hostname + url.pathname );
			return url.pathname === '/iframe_api'
				? route.fulfill( {
						contentType: 'text/javascript',
						body: iframeApiDouble,
					} )
				: route.fulfill( {
						contentType: 'text/html',
						body: '<p>YouTube double</p>',
					} );
		} );

		await openNewPost( page );
		const insertBlock = ( attributes ) =>
			page.evaluate( ( blockAttributes ) => {
				const { dispatch } = window.wp.data;
				const block = window.wp.blocks.createBlock(
					'yt-playlist-player/player',
					blockAttributes
				);
				dispatch( 'core/preferences' ).set(
					'core/edit-post',
					'welcomeGuide',
					false
				);
				dispatch( 'core/block-editor' ).resetBlocks( [ block ] );
				dispatch( 'core/block-editor' ).selectBlock( block.clientId );
				dispatch( 'core/edit-post' ).openGeneralSidebar(
					'edit-post/block'
				);
			}, attributes );

		// Below WordPress 7.1 the canvas is an iframe only while every
		// registered block declares API version 3.
		const canvas = page.frameLocator( 'iframe[name="editor-canvas"]' );
		await insertBlock( { playlistId: 'invalid!' } );
		await expect(
			canvas.locator( '.ytpp-player-editor .components-placeholder' )
		).toBeVisible();
		expect( requests ).toEqual( [] );

		await insertBlock( { playlistId, aspectRatio: '4:3' } );
		const preview = canvas.locator( '.ytpp-player-editor__preview' );
		await expect(
			preview
				.frameLocator( 'iframe' )
				.frameLocator( '#ytpp-preview-player' )
				.getByText( 'YouTube double' )
		).toBeVisible();
		// The editor stylesheet applies inside the canvas.
		await expect( preview ).toHaveCSS( 'position', 'relative' );
		await expect( preview ).toHaveCSS( 'aspect-ratio', /^1\.333/ );
		expect( requests ).toEqual( [ 'www.youtube-nocookie.com/embed' ] );

		await page
			.getByRole( 'button', { name: 'Check playlist availability' } )
			.click();
		await expect(
			page.getByText(
				'The playlist is available and contains at least one playable item.'
			)
		).toBeVisible();
		expect( requests ).toContain( 'www.youtube.com/iframe_api' );
	} );
} );
