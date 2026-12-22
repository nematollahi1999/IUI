import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { readdirSync } from 'node:fs';
import path from 'node:path';

const names = readdirSync(path.resolve(import.meta.dirname, '../../../registry/components'));

for (const name of names) {
	test(name, async ({ page }) => {
		const errors: string[] = [];
		page.on('pageerror', (error) => errors.push(error.message));
		page.on('console', (message) => {
			if (message.type() === 'error' || /hydrat/i.test(message.text())) errors.push(message.text());
		});

		const response = await page.goto(`/components/${name}`);
		expect(response?.status()).toBe(200);
		await page.waitForLoadState('networkidle');
		expect(errors).toEqual([]);

		const axe = await new AxeBuilder({ page }).include('main').analyze();
		const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
		expect(serious.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);

		await page.setViewportSize({ width: 360, height: 700 });
		for (const dir of ['ltr', 'rtl']) {
			await page.evaluate((value) => (document.documentElement.dir = value), dir);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(overflow, `horizontal overflow in ${dir}`).toBeLessThanOrEqual(0);
		}
	});
}
