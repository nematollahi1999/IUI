import { popover } from '@ui-sdk/core/popover';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the popover primitive.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: PopoverRoot,
	Trigger: PopoverTriggerPart,
	Content: PopoverContentPart,
	Title: PopoverTitlePart,
	Description: PopoverDescriptionPart,
	Close: PopoverClosePart,
	Arrow: PopoverArrowPart
} = createParts(popover, {
	trigger: 'button',
	content: 'div',
	title: 'h2',
	description: 'p',
	close: 'button',
	arrow: 'div'
});
