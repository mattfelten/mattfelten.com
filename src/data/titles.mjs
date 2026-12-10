/**
 * The one list of job titles used across the site (src/data/titles.json).
 * Every title is a /resume variant (?title=<slug>, printed to a PDF) and is
 * cycled by the homepage typewriter. The first is the default on both.
 *
 * Plain JS (not astro:content) so scripts/resume-pdfs.mjs can import it too.
 */

import titles from './titles.json' with { type: 'json' };

/** @type {string[]} */
export { titles };

/** "Design Engineer" -> "design-engineer" */
export const slugify = title => title.toLowerCase().replace(/\s+/g, '-');

/** @type {{ slug: string, role: string }[]} */
export const resumeTitles = titles.map(title => ({
	slug: slugify(title),
	role: title,
}));
