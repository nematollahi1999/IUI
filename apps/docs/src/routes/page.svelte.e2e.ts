import { expect, test } from '@playwright/test';

test('renders the landing page with Tailwind styles', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Source-first Svelte components'
	);

	const backgroundColor = await page
		.locator('main')
		.evaluate((element) => getComputedStyle(element).backgroundColor);
	expect(backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
});
