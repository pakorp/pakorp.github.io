import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.svx'],
	preprocess: [vitePreprocess(), mdsvex()],
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			// Every route is prerendered (src/routes/+layout.ts). The fallback is only for unknown
			// URLs: GitHub Pages serves 404.html for them, and so does nginx (deploy/nginx.conf).
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		// Content-Security-Policy as a <meta> tag with hashes of SvelteKit's inline scripts.
		// frame-ancestors can't be set in <meta>; nginx sends it (deploy/security-headers.conf).
		csp: {
			mode: 'hash',
			directives: {
				'default-src': ['self'],
				'script-src': ['self'],
				'style-src': ['self', 'unsafe-inline'],
				'img-src': ['self', 'data:', 'https://badges.vilde.dev'],
				'font-src': ['self'],
				'connect-src': ['self'],
				'object-src': ['none'],
				'base-uri': ['self'],
				'form-action': ['self']
			}
		}
	}
};

export default config;
