# CLAUDE.md: resume

Guidance for updating `/resume`. Read this before changing anything in `src/resume/`, `src/pages/resume/` or `src/content/roles/`.

## The one rule: it prints on one page

The resume is a single printed page. Every change (new job, new bullet, longer title, longer tagline) must still print as **one page** with every variant and with the phone shown. If it spills, cut words or show fewer roles in full. Never shrink the type or spacing to make it fit: the design is 1:1 with Figma.

## Where things live

| What | Where |
| --- | --- |
| Job history (company, title, dates, bullets) | `src/content/roles/*.mdx`, one file per job. Bullets are the MDX body (a Markdown list). `additionalRoles: N` adds the "N additional roles" pill. |
| How many jobs show in full | `FULL_ROLES` in `src/resume/resume.ts`. The newest N roles show in full; the rest are listed by company in the "Previous ten years…" line. N is "as many as fit on one page". |
| Title variants (first is the default) | `src/data/titles.json`, titles with `"resume": true`. The same list drives the homepage typewriter (`"homepage": true`) and the PDF script. |
| Name, tagline, contact | `src/resume/resume.ts` |
| Layout and styles | `src/resume/Resume.astro` |
| Route, URL params, headers | `src/pages/resume/index.astro` |

This file lives in `src/resume/`, not `src/pages/resume/`, because Astro publishes any `.md` file under `src/pages/` as a page.

## Common updates

- **New job:** add `src/content/roles/YYYY-company.mdx` with `company`, `role`, `start` (and `end` once it ends), plus a bullet list body. The oldest full role drops to the "previous" line on its own. Then check one page.
- **Title or bullets changed:** edit that role's file. Then check one page.
- **Dates:** `start`/`end` are dates (`2025-06-02`). They render as "June 2025 - Present" with AP-style months (Jan, Feb, Mar, Apr, May, June, July, Aug, Sept, Oct, Nov, Dec). The month shown is the month of the date, so an end date of `2022-02-01` reads "Feb 2022"; use the last day of the month you actually left.
- **New title variant:** add it to `src/data/titles.json` with `"resume": true`. The slug is the title, kebab-cased. The PDF build picks it up automatically. Check that its tagline still wraps to two lines.

## Checking one page

Check every variant, with the phone shown, since the phone adds a line to the contact block:

```bash
RESUME_PHONE='(555) 555-5555' npx astro dev --port 4321
```

Then print each variant to PDF and confirm one page. With Playwright:

```js
// node check-one-page.js  (Playwright must be installed)
const { chromium } = require('playwright');
const titles = require('./src/data/titles.json')
	.filter(t => t.resume)
	.map(t => t.title.toLowerCase().replace(/\s+/g, '-'));
(async () => {
	const browser = await chromium.launch();
	const page = await browser.newPage();
	for (const title of titles) {
		await page.goto(`http://localhost:4321/resume?title=${title}&phone`, {
			waitUntil: 'networkidle',
		});
		const pdf = await page.pdf({
			preferCSSPageSize: true,
			printBackground: true,
		});
		const pages = (
			pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []
		).length;
		console.log(title, pages === 1 ? 'OK, 1 page' : `OVER: ${pages} pages`);
	}
	await browser.close();
})();
```

By hand: open `/resume?phone` in Chrome, press Cmd-P, and check the preview says 1 page.

`astro dev` runs as a background daemon. Stop it with `npx astro dev stop` before restarting it with different env vars, or you will keep testing the old server.

## PDFs

Every deploy prints each variant to `/resume/<variant>.pdf` (e.g. `/resume/design-engineer.pdf`). `scripts/resume-pdfs.mjs` runs before `astro build` (the `resume:pdfs` step in `npm run build`): it starts the dev server, prints each variant with Playwright Chromium and writes to `public/resume/` (gitignored). PDFs use the page defaults, so no phone unless `RESUME_SHOW_PHONE=true`. `netlify.toml` sends `X-Robots-Tag: noindex` on `/resume/*`. If Chromium can't run, the script warns and the build carries on without PDFs.

## How it works (don't break these)

- **Sizes are Figma units.** Everything in `Resume.astro` is `calc(N * var(--u))`, where N is the size in the Figma file (zfvWcmnVN7pAwZ0eNg7nD7, node 2275:98). In print 1u = 1pt on a 593×792pt page, the frame's own Figma PDF export size. On screen `--u` scales with the viewport. Keep new sizes in Figma units.
- **Print is always light.** Dark mode overrides sit under `@media screen and (prefers-color-scheme: dark)`, so printing from a dark browser still gives the light PDF.
- **Screen-only UI never prints:** the Cmd-K palette and the "See my work" button are hidden in `@media print`.
- **Bullets come from MDX**, so their styles use `:global(ul)` / `:global(li)` inside `.bullets`.
- **Phone number is never committed.** It comes from the `RESUME_PHONE` Netlify env var and only renders with `?phone` (or `RESUME_SHOW_PHONE=true`). The page renders on request (`prerender = false`) so it isn't sent otherwise.
- **Unlisted and unindexable:** nothing links to `/resume`, and it sends `X-Robots-Tag: noindex, nofollow` plus a robots meta tag. Don't add it to nav or a sitemap.
- **Font is the regular site Nudica.** Glyphs sit about 1pt higher than Figma draws them. That's accepted; don't add metric overrides back.

## Deliberate differences from Figma

- Figma uses Manrope on a few date and title layers by accident; this uses Nudica throughout.
- The name is Nudica Medium: Figma asks for SemiBold, which isn't installed there, so Figma shows Medium.
- Mission Cloud (2022) drops the Figma bullet with the "X% increase in adoption" placeholder, to make room for Sublime Security.
- Five roles show in full (Figma shows four), so ServiceTitan stays on the page after Sublime Security was added.
- The Phuse's dates in `2010-thephuse.mdx` were inferred from the gap in the history. Confirm them if they ever get displayed.
