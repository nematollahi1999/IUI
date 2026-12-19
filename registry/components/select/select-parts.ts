import { select } from '@ui-sdk/core/select';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the select primitive.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: SelectRoot,
	Label: SelectLabelPart,
	Trigger: SelectTriggerPart,
	Value: SelectValuePart,
	Content: SelectContentPart,
	Item: SelectItemPart,
	Group: SelectGroupPart,
	GroupLabel: SelectGroupLabelPart,
	Separator: SelectSeparatorPart,
	FormInput: SelectFormInputPart
} = createParts(select, {
	label: 'div',
	trigger: 'button',
	value: 'span',
	content: 'div',
	item: 'div',
	group: 'div',
	'group-label': 'div',
	separator: 'div',
	'form-input': 'input'
});
