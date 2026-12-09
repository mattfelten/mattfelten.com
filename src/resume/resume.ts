/**
 * Resume content. Mirrors the "2026" section of the Resume Figma file
 * (file zfvWcmnVN7pAwZ0eNg7nD7, node 2275:98). The four 2026 frames share
 * every line except the role in the tagline, so each variant is just a role.
 *
 * Job history comes from the `roles` content collection (src/content/roles),
 * so it can be reused elsewhere. The newest FULL_ROLES roles are shown in
 * full; the rest are listed by company name at the bottom.
 */

import { getCollection, type CollectionEntry } from 'astro:content';

export type ResumeVariant = {
	slug: string;
	/** Shown in the tagline: "<role> based in Los Angeles..." */
	role: string;
	/** Gap between the intro and contact columns, in Figma units. */
	headerGap?: number;
};

/** Shown at /resume unless ?title=<slug> or RESUME_TITLE picks another. */
export const defaultVariant: ResumeVariant = {
	slug: 'design-leader',
	role: 'Design Leader',
};

export const variants: ResumeVariant[] = [
	defaultVariant,
	{ slug: 'designer', role: 'Designer', headerGap: 72 },
	{ slug: 'design-engineer', role: 'Design Engineer' },
	{ slug: 'frontend-engineer', role: 'Frontend Engineer' },
];

export const name = 'Matt Felten';

export const tagline = (role: string) =>
	// Non-breaking space keeps the role attached to "based", as in Figma.
	`${role} based in Los Angeles specializing in solving complex problems through collaboration, data, and hard work.`;

/**
 * The phone number is not in the repo. It comes from the RESUME_PHONE
 * environment variable and only renders when asked for (see index.astro).
 */
export const contact = {
	location: 'Pasadena, CA',
	email: 'm@mattfelten.com',
	website: 'mattfelten.com',
	websiteUrl: 'https://mattfelten.com',
};

// AP-style month abbreviations, as used in the Figma file
const MONTHS = [
	'Jan',
	'Feb',
	'Mar',
	'Apr',
	'May',
	'June',
	'July',
	'Aug',
	'Sept',
	'Oct',
	'Nov',
	'Dec',
];

/** "June 2025". Dates in the collection are UTC midnight, so read them as UTC. */
const monthYear = (date: Date) =>
	`${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

export const formatDates = ({ start, end }: CollectionEntry<'roles'>['data']) =>
	`${monthYear(start)} - ${end ? monthYear(end) : 'Present'}`;

export const formatAdditionalRoles = (count: number) =>
	`${count} additional ${count === 1 ? 'role' : 'roles'}`;

/**
 * How many of the newest roles are shown in full. This is as many as fit on
 * one printed page: raise it only if the PDF still comes out as one page
 * (see src/resume/CLAUDE.md).
 */
export const FULL_ROLES = 5;

/** All roles, newest first, split into the ones shown in full and the rest. */
export const getRoles = async () => {
	const roles = (await getCollection('roles')).sort(
		(a, b) => b.data.start.valueOf() - a.data.start.valueOf(),
	);
	const featured = roles.slice(0, FULL_ROLES);
	const previousCompanies = [
		...new Set(roles.slice(FULL_ROLES).map(role => role.data.company)),
	];
	return { featured, previousCompanies };
};
