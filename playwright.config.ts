import { defineConfig } from '@playwright/test';

export default defineConfig({
	// Its own port, so a `vite preview` left running on the default 4173 can't block the tests.
	webServer: {
		command: 'npm run build && npm run preview -- --port 4199 --strictPort',
		port: 4199
	},
	testDir: 'e2e'
});
