import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors

	extensions: ['.svelte', '.svx'],

	preprocess: [vitePreprocess(), mdsvex()],
	kit: {
		adapter: adapter({
		// default options
		pages: 'build',
		assets: 'build',
		fallback: 'index.html',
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
    },
    paths: {
      base: '' // <--- empty for user/organization sites
    }
  }
};

export default config;
