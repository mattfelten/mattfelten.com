/**
 * The one list of job titles used across the site. Edit src/data/titles.json:
 *   resume    shown as a /resume variant (?title=<slug>) and printed to a PDF.
 *             The first resume title is the default.
 *   homepage  cycled by the typewriter in the homepage intro, in this order.
 *
 * Plain JS (not astro:content) so scripts/resume-pdfs.mjs can import it too.
 */

import titles from './titles.json' with { type: 'json' };

/** "Design Engineer" -> "design-engineer" */
export const slugify = title => title.toLowerCase().replace(/\s+/g, '-');

/** @type {{ slug: string, role: string }[]} */
export const resumeTitles = titles
	.filter(t => t.resume)
	.map(t => ({ slug: slugify(t.title), role: t.title }));

/** @type {string[]} */
export const homepageTitles = titles.filter(t => t.homepage).map(t => t.title);
