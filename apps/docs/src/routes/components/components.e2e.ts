import { expect, test } from '@playwright/test';

test('renders Button variants, sizes, and disabled state', async ({ page }) => {
	await page.goto('/components');

	for (const name of ['Primary', 'Secondary', 'Outline', 'Ghost', 'Destructive']) {
		const button = page.getByRole('button', { name, exact: true });
		await expect(button).toBeVisible();
		await expect(button).toHaveAttribute('type', 'button');
	}

	const primaryBackground = await page
		.getByRole('button', { name: 'Primary', exact: true })
		.evaluate((element) => getComputedStyle(element).backgroundColor);
	const ghostBackground = await page
		.getByRole('button', { name: 'Ghost', exact: true })
		.evaluate((element) => getComputedStyle(element).backgroundColor);
	expect(primaryBackground).not.toBe(ghostBackground);

	const small = await page.getByRole('button', { name: 'Small', exact: true }).boundingBox();
	const medium = await page.getByRole('button', { name: 'Medium', exact: true }).boundingBox();
	const large = await page.getByRole('button', { name: 'Large', exact: true }).boundingBox();
	const icon = await page.getByRole('button', { name: 'Add item', exact: true }).boundingBox();

	expect(small?.height).toBeCloseTo(32, 0);
	expect(medium?.height).toBeCloseTo(36, 0);
	expect(large?.height).toBeCloseTo(44, 0);
	expect(icon?.width).toBeCloseTo(36, 0);
	expect(icon?.height).toBeCloseTo(36, 0);

	const disabled = page.getByRole('button', { name: 'Disabled', exact: true });
	await expect(disabled).toBeDisabled();
	const disabledOpacity = await disabled.evaluate((element) =>
		Number(getComputedStyle(element).opacity)
	);
	expect(disabledOpacity).toBeLessThan(1);
});

test('supports Input labels, binding, disabled, invalid, and focus-visible states', async ({
	page
}) => {
	await page.goto('/components');

	const nameInput = page.getByLabel('Display name');
	await expect(nameInput).toBeVisible();
	await nameInput.fill('Grace Hopper');
	await expect(page.getByText('Grace Hopper', { exact: true })).toBeVisible();

	await page.locator('label[for="display-name"]').click();
	await expect(nameInput).toBeFocused();

	const disabledInput = page.getByLabel('Disabled email');
	await expect(disabledInput).toBeDisabled();

	const invalidInput = page.getByLabel('Invalid email');
	await expect(invalidInput).toHaveAttribute('aria-invalid', 'true');
	await expect(invalidInput).toHaveAccessibleDescription('Enter a valid email address.');

	const normalBorder = await nameInput.evaluate(
		(element) => getComputedStyle(element).borderTopColor
	);
	const invalidBorder = await invalidInput.evaluate(
		(element) => getComputedStyle(element).borderTopColor
	);
	expect(invalidBorder).not.toBe(normalBorder);

	await nameInput.focus();
	const normalFocus = await nameInput.evaluate((element) => {
		const style = getComputedStyle(element);
		return {
			focusVisible: element.matches(':focus-visible'),
			outlineStyle: style.outlineStyle,
			outlineWidth: style.outlineWidth,
			outlineColor: style.outlineColor
		};
	});
	expect(normalFocus.focusVisible).toBe(true);
	expect(normalFocus.outlineStyle).not.toBe('none');
	expect(normalFocus.outlineWidth).toBe('2px');

	await invalidInput.focus();
	const invalidFocusColor = await invalidInput.evaluate(
		(element) => getComputedStyle(element).outlineColor
	);
	expect(invalidFocusColor).not.toBe(normalFocus.outlineColor);
});

test('supports Textarea labels, binding, disabled, and invalid states', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Textarea', exact: true }) });
	const notes = section.getByLabel('Release notes');
	await expect(notes).toBeVisible();
	await notes.fill('Ship it');
	await expect(section.locator('code').first()).toHaveText('7');

	await section.locator('label[for="release-notes"]').click();
	await expect(notes).toBeFocused();

	const disabledNotes = section.getByLabel('Disabled notes');
	await expect(disabledNotes).toBeDisabled();

	const invalidNotes = section.getByLabel('Invalid bio');
	await expect(invalidNotes).toHaveAttribute('aria-invalid', 'true');
	await expect(invalidNotes).toHaveAccessibleDescription('Shorten the bio to 120 characters.');

	const normalBorder = await notes.evaluate((element) => getComputedStyle(element).borderTopColor);
	const invalidBorder = await invalidNotes.evaluate(
		(element) => getComputedStyle(element).borderTopColor
	);
	expect(invalidBorder).not.toBe(normalBorder);

	await notes.focus();
	const focusState = await notes.evaluate((element) => {
		const style = getComputedStyle(element);
		return {
			focusVisible: element.matches(':focus-visible'),
			outlineStyle: style.outlineStyle,
			outlineWidth: style.outlineWidth
		};
	});
	expect(focusState.focusVisible).toBe(true);
	expect(focusState.outlineStyle).not.toBe('none');
	expect(focusState.outlineWidth).toBe('2px');
});

test('renders Spinner sizes and accessible status labels', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Spinner', exact: true }) });
	const small = section.getByRole('status', { name: 'Loading small' });
	const medium = section.getByRole('status', { name: 'Loading medium' });
	const large = section.getByRole('status', { name: 'Loading large' });
	const saving = section.getByRole('status', { name: 'Saving' });

	await expect(small).toBeVisible();
	await expect(medium).toBeVisible();
	await expect(large).toBeVisible();
	await expect(saving).toBeVisible();
	await expect(small.locator('svg')).toHaveAttribute('aria-hidden', 'true');

	const smallBox = await small.boundingBox();
	const mediumBox = await medium.boundingBox();
	const largeBox = await large.boundingBox();
	expect(smallBox?.width).toBeCloseTo(16, 0);
	expect(mediumBox?.width).toBeCloseTo(20, 0);
	expect(largeBox?.width).toBeCloseTo(32, 0);
});

test('toggles Checkbox and Switch from pointer and keyboard', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Checkbox and Switch', exact: true }) });

	const updates = section.getByLabel('Receive product updates');
	await expect(updates).toBeChecked();
	await expect(section.getByText('Updates enabled:')).toBeVisible();

	await section.getByText('Receive product updates', { exact: true }).click();
	await expect(updates).not.toBeChecked();

	await updates.focus();
	await page.keyboard.press('Space');
	await expect(updates).toBeChecked();

	const terms = section.getByLabel('Accept terms (partially selected)');
	const isIndeterminate = await terms.evaluate(
		(element) => (element as HTMLInputElement).indeterminate
	);
	expect(isIndeterminate).toBe(true);

	const locked = section.getByLabel('Locked option');
	await expect(locked).toBeDisabled();
	await expect(locked).toBeChecked();

	const notifications = section.getByRole('switch', { name: 'Email notifications' });
	await expect(notifications).toHaveAttribute('aria-checked', 'false');
	await notifications.click();
	await expect(notifications).toHaveAttribute('aria-checked', 'true');

	await notifications.focus();
	await page.keyboard.press('Space');
	await expect(notifications).toHaveAttribute('aria-checked', 'false');

	const lockedSwitch = section.getByRole('switch', { name: 'Locked switch' });
	await expect(lockedSwitch).toBeDisabled();
	await expect(lockedSwitch).toHaveAttribute('aria-checked', 'true');
});

test('renders Badge variants and Separator semantics', async ({ page }) => {
	await page.goto('/components');

	const badgeSection = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Input, Label, and Badge' }) });

	const defaultBadge = badgeSection.locator('span').filter({ hasText: /^Default$/ });
	const outlineBadge = badgeSection.locator('span').filter({ hasText: /^Outline$/ });
	await expect(defaultBadge).toBeVisible();
	await expect(outlineBadge).toBeVisible();

	const defaultBadgeBackground = await defaultBadge.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);
	const outlineBadgeBackground = await outlineBadge.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);
	expect(defaultBadgeBackground).not.toBe(outlineBadgeBackground);

	const separatorSection = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Separator', exact: true }) });
	const separators = separatorSection.getByRole('separator');
	await expect(separators).toHaveCount(2);
	await expect(separators.nth(0)).toHaveAttribute('aria-orientation', 'horizontal');
	await expect(separators.nth(1)).toHaveAttribute('aria-orientation', 'vertical');
	await expect(
		separatorSection.locator('[role="none"][data-orientation="horizontal"]')
	).toHaveCount(1);
});

test('Dialog opens, keeps focus inside, and closes with Escape', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Dialog', exact: true }) });
	const trigger = section.getByRole('button', { name: 'Edit profile' });
	await trigger.click();

	const dialog = page.getByRole('dialog', { name: 'Edit profile' });
	await expect(dialog).toBeVisible();
	await expect(dialog).toHaveAttribute('aria-modal', 'true');
	await expect(dialog).toHaveAccessibleDescription(/Make changes to your profile here/);

	const input = dialog.getByLabel('Dialog display name');
	await expect(input).toBeFocused();

	for (let index = 0; index < 5; index += 1) {
		await page.keyboard.press('Tab');
		const focusInsideDialog = await page.evaluate(
			() => document.activeElement?.closest('[role="dialog"]') !== null
		);
		expect(focusInsideDialog).toBe(true);
	}

	await page.keyboard.press('Escape');
	await expect(dialog).toHaveCount(0);
	await expect(trigger).toBeFocused();
});

test('Popover opens with focus, names itself, and closes with Escape', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Popover', exact: true }) });
	const trigger = section.getByRole('button', { name: 'Share document' });
	await trigger.click();

	const popover = page.getByRole('dialog', { name: 'Share this document' });
	await expect(popover).toBeVisible();
	await expect(popover).toHaveAccessibleDescription('Anyone with the link can view it.');
	await expect(popover.getByLabel('Share link')).toBeFocused();

	await page.keyboard.press('Escape');
	await expect(popover).toHaveCount(0);
	await expect(trigger).toBeFocused();
});

test('Tabs follow arrow keys, skip disabled tabs, and switch panels', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Tabs', exact: true }) });
	const list = section.getByRole('tablist', { name: 'Settings' });
	const account = list.getByRole('tab', { name: 'Account' });
	const password = list.getByRole('tab', { name: 'Password' });
	const notifications = list.getByRole('tab', { name: 'Notifications' });

	await expect(account).toHaveAttribute('aria-selected', 'true');
	await expect(notifications).toHaveAttribute('aria-disabled', 'true');
	await expect(section.getByText('Manage your profile and contact details.')).toBeVisible();

	await account.focus();
	await page.keyboard.press('ArrowRight');
	await expect(password).toHaveAttribute('aria-selected', 'true');
	await expect(password).toBeFocused();
	await expect(section.getByText('Choose a new password for your account.')).toBeVisible();
	await expect(section.getByText('Manage your profile and contact details.')).toHaveCount(0);

	// The next tab is disabled, so selection stays on Password.
	await page.keyboard.press('ArrowRight');
	await expect(password).toHaveAttribute('aria-selected', 'true');

	await password.focus();
	await page.keyboard.press('ArrowLeft');
	await expect(account).toHaveAttribute('aria-selected', 'true');
	await expect(account).toBeFocused();
});

test('Dropdown menu opens, moves focus with arrows, selects, and closes', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Dropdown Menu', exact: true }) });
	const trigger = section.getByRole('button', { name: 'Open menu' });
	await trigger.click();

	const menu = page.getByRole('menu');
	await expect(menu).toBeVisible();
	await expect(menu.getByRole('group', { name: 'My account' })).toBeVisible();
	const archive = menu.getByRole('menuitem', { name: /Archive/ });
	await expect(archive).toHaveAttribute('aria-disabled', 'true');

	const profile = menu.getByRole('menuitem', { name: /Profile/ });
	const settings = menu.getByRole('menuitem', { name: /Settings/ });
	await page.keyboard.press('ArrowDown');
	await expect(profile).toBeFocused();
	await page.keyboard.press('ArrowDown');
	await expect(settings).toBeFocused();

	await page.keyboard.press('Enter');
	await expect(menu).toHaveCount(0);
	await expect(trigger).toBeFocused();

	await trigger.click();
	await expect(menu).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(menu).toHaveCount(0);
	await expect(trigger).toBeFocused();
});

test('Select opens, chooses with the keyboard, updates the form value, and closes', async ({
	page
}) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Select', exact: true }) });
	const trigger = section.getByRole('combobox', { name: 'Role' });
	await expect(trigger).toContainText('Editor');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	await expect(section.locator('input[name="role"]')).toHaveValue('editor');

	await trigger.click();
	const listbox = page.getByRole('listbox');
	await expect(listbox).toBeVisible();
	await expect(listbox.getByRole('option', { name: 'Editor' })).toHaveAttribute(
		'aria-selected',
		'true'
	);
	await expect(listbox.getByRole('option', { name: 'Admin' })).toHaveAttribute(
		'aria-disabled',
		'true'
	);

	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('Enter');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	await expect(trigger).toContainText('Billing');
	await expect(section.locator('input[name="role"]')).toHaveValue('billing');
	await expect(trigger).toBeFocused();

	await trigger.click();
	await expect(listbox).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(listbox).toBeHidden();
	await expect(trigger).toBeFocused();
});

test('Tooltip opens on keyboard focus, shows the shortcut, and closes with Escape', async ({
	page
}) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Tooltip', exact: true }) });

	const trigger = section.getByRole('button', { name: 'Save draft' });
	const tooltip = page.getByRole('tooltip').filter({ hasText: 'Save your changes' });

	await page.getByRole('combobox', { name: 'Role' }).focus();
	await page.keyboard.press('Tab');
	await expect(trigger).toBeFocused();
	await expect(tooltip).toBeVisible();

	await page.keyboard.press('Escape');
	await expect(tooltip).toBeHidden();
	await expect(trigger).toBeFocused();

	const search = section.getByRole('button', { name: 'Search' });
	const shortcutTooltip = page.getByRole('tooltip').filter({ hasText: 'Open search' });
	await page.keyboard.press('Tab');
	await expect(search).toBeFocused();
	await expect(shortcutTooltip).toBeVisible();
	await expect(shortcutTooltip).toContainText(/Ctrl\+K|⌘K/);
});

test('Accordion opens one panel at a time from the keyboard', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Accordion', exact: true }) });
	const shipping = section.getByRole('button', { name: 'Shipping options' });
	const returns = section.getByRole('button', { name: 'Returns' });
	const shippingPanel = section.getByText('Orders arrive in five to seven days.');
	const returnsPanel = section.getByText('Return items within thirty days.');

	await expect(shipping).toHaveAttribute('aria-expanded', 'true');
	await expect(shippingPanel).toBeVisible();
	await expect(returns).toHaveAttribute('aria-expanded', 'false');
	await expect(returnsPanel).toBeHidden();

	await returns.focus();
	await page.keyboard.press('Enter');
	await expect(returns).toHaveAttribute('aria-expanded', 'true');
	await expect(returnsPanel).toBeVisible();
	await expect(shipping).toHaveAttribute('aria-expanded', 'false');
	await expect(shippingPanel).toBeHidden();

	await page.keyboard.press('Space');
	await expect(returns).toHaveAttribute('aria-expanded', 'false');
	await expect(returnsPanel).toBeHidden();
});

test('Combobox filters options with the keyboard and selects a value', async ({ page }) => {
	await page.goto('/components');

	const section = page
		.locator('section')
		.filter({ has: page.getByRole('heading', { name: 'Combobox', exact: true }) });
	const input = section.getByRole('combobox', { name: 'Framework' });
	await expect(input).toHaveValue('SvelteKit');

	await input.click();
	const listbox = page.getByRole('listbox');
	await expect(listbox).toBeVisible();

	await input.fill('nu');
	await expect(listbox.getByRole('option', { name: 'Nuxt' })).toBeVisible();
	await expect(listbox.getByRole('option', { name: 'Remix' })).toHaveCount(0);

	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('Enter');
	await expect(section.getByText('Selected: nuxt')).toBeVisible();
	await expect(input).toHaveValue('Nuxt');
	await expect(listbox).toBeHidden();
});

test('updates component colors with the dark theme', async ({ page }) => {
	await page.goto('/components');

	const primaryButton = page.getByRole('button', { name: 'Primary', exact: true });
	const lightBackground = await primaryButton.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);

	await page.getByRole('button', { name: 'Dark', exact: true }).click();
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

	const darkBackground = await primaryButton.evaluate(
		(element) => getComputedStyle(element).backgroundColor
	);
	expect(darkBackground).not.toBe(lightBackground);
});
