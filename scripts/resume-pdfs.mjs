/**
 * Prints every /resume variant to a PDF, so each deploy ships current PDFs at
 * /resume/<variant>.pdf (e.g. /resume/design-engineer.pdf).
 *
 * Runs before `astro build`: starts the dev server, prints each variant with
 * Playwright Chromium, and writes the files to public/resume/ (gitignored),
 * which the build copies into dist/. PDFs follow the page's defaults, so the
 * phone is left off unless RESUME_SHOW_PHONE=true.
 *
 * If Chromium can't run, it warns and exits 0 so the site still deploys.
 */

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

import { resumeTitles } from '../src/data/titles.mjs';

const PORT = 4329;
const BASE = `http://localhost:${PORT}`;
const OUT = new URL('../public/resume/', import.meta.url);
// Same list the resume uses (src/data/titles.json, titles marked `resume`)
const VARIANTS = resumeTitles.map(title => title.slug);

const waitFor = async (url, timeoutMs = 90_000) => {
	const start = Date.now();
	while (Date.now() - start < timeoutMs) {
		try {
			if ((await fetch(url)).ok) return;
		} catch {}
		await new Promise(r => setTimeout(r, 500));
	}
	throw new Error(`Timed out waiting for ${url}`);
};

const server = spawn(
	'npx',
	['astro', 'dev', '--port', String(PORT), '--host', '127.0.0.1'],
	{ stdio: 'ignore', detached: true },
);
const stop = () => {
	try {
		process.kill(-server.pid);
	} catch {}
};

try {
	const { chromium } = await import('playwright');
	await waitFor(`${BASE}/resume`);
	await mkdir(OUT, { recursive: true });

	const browser = await chromium.launch(
		process.env.CHROME_PATH
			? { executablePath: process.env.CHROME_PATH }
			: {},
	);
	const page = await browser.newPage();
	for (const variant of VARIANTS) {
		await page.goto(`${BASE}/resume?title=${variant}`, {
			waitUntil: 'networkidle',
		});
		const pdf = await page.pdf({
			preferCSSPageSize: true,
			printBackground: true,
		});
		const pages = (
			pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []
		).length;
		await writeFile(new URL(`${variant}.pdf`, OUT), pdf);
		console.log(
			`resume-pdfs: ${variant}.pdf (${pages} page${pages === 1 ? '' : 's'})`,
		);
		if (pages !== 1)
			console.warn(`resume-pdfs: ${variant} is over one page`);
	}
	await browser.close();
} catch (error) {
	console.warn(`resume-pdfs: skipped, ${error.message}`);
} finally {
	stop();
}
