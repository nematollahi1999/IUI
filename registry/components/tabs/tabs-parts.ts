import { tabs } from '@ui-sdk/core/tabs';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the tabs primitive.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: TabsRoot,
	List: TabsListPart,
	Tab: TabsTabPart,
	Panel: TabsPanelPart
} = createParts(tabs, {
	root: 'div',
	list: 'div',
	tab: 'button',
	panel: 'div'
});
