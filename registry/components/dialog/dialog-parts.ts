import { dialog } from '@ui-sdk/core/dialog';
import { createParts } from '@ui-sdk/svelte/primitive';

/**
 * Generated UI SDK parts for the dialog primitive.
 * Our own Svelte components wrap these with styling and a public API.
 */
export const {
	Root: DialogRoot,
	Trigger: DialogTriggerPart,
	Backdrop: DialogBackdropPart,
	Content: DialogContentPart,
	Title: DialogTitlePart,
	Description: DialogDescriptionPart,
	Close: DialogClosePart
} = createParts(dialog, {
	trigger: 'button',
	backdrop: 'div',
	content: 'div',
	title: 'h2',
	description: 'p',
	close: 'button'
});
