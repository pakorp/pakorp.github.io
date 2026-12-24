import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitest/config';
import { sveltekit } from '@sveltejs/kit/vite';
import { playwright } from '@vitest/browser-playwright';
import { personalInfo } from './src/lib/data/data.ts';

export default defineConfig({
	// Vite inlines small assets as data: URLs; the CSP's font-src 'self' blocks data: fonts, so
	// font files always stay separate files.
	build: { assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined) },
	plugins: [
		tailwindcss(),
		sveltekit({
			preprocess: vitePreprocess(),
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				// Every route is prerendered (src/routes/+layout.ts). The fallback is only for unknown
				// URLs: GitHub Pages serves 404.html for them, and so does nginx (deploy/nginx.conf).
				fallback: '404.html',
				precompress: false,
				strict: true
			}),

			// CI builds are named after their commit, so /_app/version.json says what the live site runs
			// (scripts/check-live.mjs). Elsewhere SvelteKit's default, a timestamp, applies.
			...(process.env.GITHUB_SHA && { version: { name: process.env.GITHUB_SHA } }),

			prerender: {
				// The CV PDF is made after the build (scripts/make-cv.mjs), so the prerenderer finds
				// its links dead. Any other broken link still fails the build.
				handleHttpError: ({ path, message }) => {
					if (path !== personalInfo.basic.cvUrl) throw new Error(message);
				}
			},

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
					// badges.vilde.dev sends access-control-allow-origin: *, so the page may read the badges
					'connect-src': ['self', 'https://badges.vilde.dev'],
					'object-src': ['none'],
					'base-uri': ['self'],
					'form-action': ['self']
				}
			}
		}),
		devtoolsJson()
	],
	test: {
		expect: { requireAssertions: true },
		// Reported on every CI run, never enforced: a number is a prompt to look, not a gate
		// (docs/adr/0003-quality-standards.md).
		coverage: {
			provider: 'v8',
			include: ['src/**/*.{ts,svelte}'],
			exclude: ['src/**/*.{test,spec}.ts', 'src/**/*.d.ts'],
			reporter: ['text-summary', 'json-summary', 'lcov', 'html']
		},
		projects: [
			{
				extends: true,
				test: {
					name: 'client',
					browser: {
						enabled: true,
						provider: playwright(),
						headless: true,
						instances: [{ browser: 'chromium' }]
					},
					include: ['src/**/*.svelte.{test,spec}.{js,ts}'],
					exclude: ['src/lib/server/**'],
					setupFiles: ['./vitest-setup-client.ts']
				}
			},
			{
				extends: true,
				test: {
					name: 'server',
					environment: 'node',
					include: ['src/**/*.{test,spec}.{js,ts}'],
					exclude: ['src/**/*.svelte.{test,spec}.{js,ts}']
				}
			}
		]
	}
});
