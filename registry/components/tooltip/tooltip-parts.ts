import { tooltip } from '@ui-sdk/core/tooltip';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the tooltip primitive.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: TooltipRoot,
	Trigger: TooltipTriggerPart,
	Content: TooltipContentPart
} = createParts(tooltip, {
	trigger: 'button',
	content: 'div'
});
