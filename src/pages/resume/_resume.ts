/**
 * Resume content. Mirrors the "2026" section of the Resume Figma file
 * (file zfvWcmnVN7pAwZ0eNg7nD7, node 2275:98). The four 2026 frames share
 * every line except the role in the tagline, so each variant is just a role.
 */

export type ResumeVariant = {
	slug: string;
	/** Shown in the tagline: "<role> based in Los Angeles..." */
	role: string;
	/** Gap between the intro and contact columns, in Figma units. */
	headerGap?: number;
};

export type Job = {
	company: string;
	dates: string;
	title: string;
	/** Optional pill next to the title, e.g. "1 additional role" */
	badge?: string;
	bullets: string[];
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

export const jobs: Job[] = [
	{
		company: 'Mission Cloud',
		dates: 'June 2025 - Present',
		title: 'Principal Design Engineer',
		badge: '1 additional role',
		bullets: [
			'Returned to Mission Cloud to focus on product design for platform-level experiences, bringing prior leadership knowledge to strengthen the design system and improve Mission Control.',
			'Designing new workflows and internal tools that streamline FinOps, account management, and customer collaboration.',
			'Worked across design, engineering, and product to ship updates that improve reliability, usability, and operational efficiency across the platform.',
		],
	},
	{
		company: 'OpenGov',
		dates: 'Sept 2024 - May 2025',
		title: 'Director, Product Design',
		bullets: [
			'Led design for core platform teams, including design systems, access control, user management, and reporting, ensuring consistency across 7+ enterprise SaaS applications.',
			'Partnered with Product and Engineering leadership to drive quarterly & annual planning, capacity strategy, and prioritization frameworks, increasing alignment and execution speed.',
			'Reinvigorated the design system initiative, accelerating time-to-market and standardizing UX across products, reducing redundant design work by 30%.',
		],
	},
	{
		company: 'Mission Cloud',
		dates: 'Feb 2022 - Sept 2024',
		title: 'Manager, Product Design & Frontend Engineering',
		bullets: [
			'Built and led a cross-functional Product Design and Frontend Engineering team, scaling to 8 designers and engineers.',
			'Established and maintained design system libraries and collaboration processes, improving consistency and efficiency across teams.',
			// TODO: "X%" is a placeholder carried over from the Figma file.
			'Led design and development efforts from beta launch to general availability for the company’s flagship product, driving X% increase in adoption.',
			'Spearheaded new internal tooling initiatives, reducing manual work and unlocking 20+ hours of employee efficiency per month.',
		],
	},
	{
		company: 'ServiceTitan',
		dates: 'May 2018 - Jan 2022',
		title: 'Senior Design Manager, Design Systems',
		badge: '2 additional roles',
		bullets: [
			'Owned and evolved the enterprise-wide design system, partnering with Product, Engineering, and Design teams to improve usability and accessibility.',
			'Led a team of design technologists and frontend engineers, developing React & TypeScript component libraries to streamline UI development.',
			'Defined and implemented scalable processes for design system contributions, user testing, and analytics tracking, increasing adoption by 70%.',
			'Enhanced product design workflows, driving 30% improvement in team efficiency and product velocity.',
		],
	},
];

export const previousCompanies = [
	'YouCaring',
	'DreamHost',
	'The Phuse',
	'Silver Lion Design',
	'Evolve Media',
	'Spoonfactory Design',
];
