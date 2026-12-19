import { menu } from '@ui-sdk/core/menu';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the menu primitive, which backs our dropdown menu.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: DropdownMenuRoot,
	Trigger: DropdownMenuTriggerPart,
	Content: DropdownMenuContentPart,
	Item: DropdownMenuItemPart,
	Group: DropdownMenuGroupPart,
	GroupLabel: DropdownMenuGroupLabelPart,
	Separator: DropdownMenuSeparatorPart,
	Shortcut: DropdownMenuShortcutPart
} = createParts(menu, {
	trigger: 'button',
	content: 'div',
	item: 'div',
	group: 'div',
	'group-label': 'div',
	separator: 'div',
	shortcut: 'span'
});
