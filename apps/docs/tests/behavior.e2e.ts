import { expect, test } from '@playwright/test';

test('dialog opens centered and closes with Escape', async ({ page }) => {
	await page.goto('/components/dialog');
	await page.waitForLoadState('networkidle');
	await page.getByRole('button', { name: 'Add server' }).click();
	const dialog = page.getByRole('dialog');
	await expect(dialog).toBeVisible();
	await page.waitForTimeout(400);
	const box = await dialog.boundingBox();
	const view = page.viewportSize()!;
	expect(Math.abs(box!.x + box!.width / 2 - view.width / 2)).toBeLessThan(20);
	await page.keyboard.press('Escape');
	await expect(dialog).toBeHidden();
});

test('select chooses with the keyboard', async ({ page }) => {
	await page.goto('/components/select');
	await page.waitForLoadState('networkidle');
	const trigger = page.getByRole('combobox');
	await trigger.focus();
	await page.keyboard.press('Enter');
	await expect(page.getByRole('listbox')).toBeVisible();
	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('Enter');
	await expect(trigger).toContainText('Helsinki');
});

test('dark theme changes component colors', async ({ page }) => {
	await page.goto('/components/dialog');
	const color = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
	await page.evaluate(() => (document.documentElement.dataset.theme = 'light'));
	const light = await color();
	await page.evaluate(() => (document.documentElement.dataset.theme = 'dark'));
	expect(await color()).not.toBe(light);
});
