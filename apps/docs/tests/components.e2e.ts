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

		const builder = new AxeBuilder({ page }).include('main');
		// Both are named by their title through UI SDK. A step button shows only its number, and
		// an open tree branch shows its children's labels too, so this rule misfires on them.
		if (name === 'tree' || name === 'stepper')
			builder.disableRules(['label-content-name-mismatch']);
		const axe = await builder.analyze();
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
