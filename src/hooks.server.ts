import type { Handle } from '@sveltejs/kit/hooks';
import { paraglideMiddleware } from '#lib/paraglide/server.js';

// Paraglide picks the locale; routing of localized URLs is handled by `reroute` in hooks.ts
// (SvelteKit 3's event.request is readonly, so the delocalized request isn't passed on).
const handleParaglide: Handle = ({ event, resolve }) =>
	paraglideMiddleware(event.request, ({ locale }) =>
		resolve(event, {
			transformPageChunk: ({ html }) => html.replace('%paraglide.lang%', locale)
		})
	);

export const handle: Handle = handleParaglide;
