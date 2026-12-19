import { combobox } from '@ui-sdk/core/combobox';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the combobox primitive.
 * Our own Svelte components wrap these with styling and a public API.
 * Feature parts (trigger, clear, empty, item indicator) are wrapped in
 * separate components and registered with the UI SDK instance.
 */
export const {
	Root: ComboboxRoot,
	Label: ComboboxLabelPart,
	Input: ComboboxInputPart,
	Content: ComboboxContentPart,
	List: ComboboxListPart,
	Item: ComboboxItemPart,
	Group: ComboboxGroupPart,
	GroupLabel: ComboboxGroupLabelPart,
	Separator: ComboboxSeparatorPart
} = createParts(combobox, {
	label: 'label',
	input: 'input',
	content: 'div',
	list: 'div',
	item: 'div',
	group: 'div',
	'group-label': 'div',
	separator: 'div'
});
