// Captures a thumbnail of every showcase site into static/.
// Usage: pnpm screenshots [name...]   e.g. `pnpm screenshots pfeed`
import { join } from 'node:path';
import { chromium } from 'playwright';
import { showcases } from '../src/lib/showcases.ts';

const staticDir = join(import.meta.dirname, '../static');
const names = process.argv.slice(2);
const targets = names.length
	? showcases.filter((s) => names.some((name) => s.thumbnail === `/${name}-thumbnail.jpg`))
	: showcases;

if (targets.length === 0) {
	console.error(`No showcase matches: ${names.join(', ')}`);
	process.exit(1);
}

// Uses the installed Google Chrome, so no `playwright install` is needed
const browser = await chromium.launch({ channel: 'chrome' });
const context = await browser.newContext({
	viewport: { width: 1280, height: 720 }, // 16:9, same as the card
	deviceScaleFactor: 2,
	colorScheme: 'light',
	reducedMotion: 'reduce'
});

await Promise.all(
	targets.map(async ({ repoName, repoUrl, thumbnail }) => {
		const page = await context.newPage();
		try {
			const response = await page.goto(repoUrl, { waitUntil: 'load', timeout: 30_000 });
			if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'no response'}`);
			// Best effort: sites with polling or analytics may never go idle
			await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
			await page.waitForTimeout(8000); // embedded notebooks keep booting after load
			await page.screenshot({ path: join(staticDir, thumbnail), type: 'jpeg', quality: 85 });
			console.log(`✓ ${repoName} → static${thumbnail}`);
		} catch (error) {
			// Leave any existing thumbnail alone and carry on with the rest
			console.error(
				`✗ ${repoName} (${repoUrl}): ${error instanceof Error ? error.message : error}`
			);
			process.exitCode = 1;
		}
	})
);

await browser.close();
