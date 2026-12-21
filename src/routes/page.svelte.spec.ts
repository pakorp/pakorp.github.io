import { page } from '@vitest/browser/context';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Page from './+page.svelte';

describe('/+page.svelte', () => {
	it('renders the main sections', async () => {
		render(Page);

		for (const name of ['About Me', 'Professional Experience', 'Education', 'Languages']) {
			await expect.element(page.getByRole('heading', { name, exact: true })).toBeInTheDocument();
		}
	});
});
