import { expect, test } from '@playwright/test';

test('switches between light and dark themes', async ({ page }) => {
	await page.goto('/themes');

	const html = page.locator('html');
	const body = page.locator('body');

	const lightBackground = await body.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);

	await page.getByRole('button', { name: 'Dark' }).click();
	await expect(html).toHaveAttribute('data-theme', 'dark');
	const darkBackground = await body.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);

	expect(darkBackground).not.toBe(lightBackground);

	await page.getByRole('button', { name: 'Light' }).click();
	await expect(html).toHaveAttribute('data-theme', 'light');
	const restoredBackground = await body.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);
	expect(restoredBackground).toBe(lightBackground);
});

test('applies a scoped dark theme inside a light page', async ({ page }) => {
	await page.goto('/themes');

	await page.getByRole('button', { name: 'Light' }).click();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

	const scopedPanel = page.locator('[data-theme="dark"]');
	await expect(scopedPanel).toBeVisible();

	const scopedBackground = await scopedPanel.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);
	const pageBackground = await page
		.locator('body')
		.evaluate((element) => getComputedStyle(element).backgroundColor);

	expect(scopedBackground).not.toBe(pageBackground);
});
