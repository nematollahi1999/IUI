import { accordion } from '@ui-sdk/core/accordion';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the accordion primitive.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: AccordionRoot,
	Item: AccordionItemPart,
	Header: AccordionHeaderPart,
	Trigger: AccordionTriggerPart,
	Panel: AccordionPanelPart
} = createParts(accordion, {
	root: 'div',
	item: 'div',
	header: 'h3',
	trigger: 'button',
	panel: 'div'
});
