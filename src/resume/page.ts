/**
 * Shared request handling for the resume routes (/resume and /r/<token>).
 *
 * Build flags (Netlify environment variables, never in git):
 *   RESUME_TOKEN       secret path segment. When set, the resume lives only at
 *                      /r/<token> and /resume returns 404. When unset, /resume
 *                      serves it, as before.
 *   RESUME_PHONE       the phone number itself, e.g. "(555) 555-5555"
 *   RESUME_SHOW_PHONE  "true" to show the phone by default
 *   RESUME_TITLE       default title slug, e.g. "designer"
 */

import type { AstroGlobal } from 'astro';

import { defaultVariant, variants } from './resume';

export const env = (key: string): string | undefined =>
	import.meta.env[key] || process.env[key] || undefined;

const flag = (value: string | null | undefined) =>
	value != null && !['0', 'false', 'no', 'off'].includes(value.toLowerCase());

/** Headers every resume response sends. */
export const setPrivateHeaders = (Astro: AstroGlobal) => {
	Astro.response.headers.set('X-Robots-Tag', 'noindex, nofollow');
	Astro.response.headers.set('Referrer-Policy', 'no-referrer');
	// Responses differ by query string and may carry the phone: keep them out of shared caches.
	Astro.response.headers.set('Cache-Control', 'private, no-store');
};

/** Props for <Resume />, read from the URL and env. */
export const resumeProps = (Astro: AstroGlobal, basePath: string) => {
	const params = Astro.url.searchParams;

	const titleSlug = params.get('title') ?? env('RESUME_TITLE');
	const variant = variants.find(v => v.slug === titleSlug) ?? defaultVariant;

	const showPhone = params.has('phone')
		? flag(params.get('phone'))
		: flag(env('RESUME_SHOW_PHONE') ?? null);
	const phone = showPhone ? env('RESUME_PHONE') : undefined;

	const keepQuery = params.has('phone') ? `phone=${params.get('phone')}` : '';

	return { variant, phone, keepQuery, basePath };
};
