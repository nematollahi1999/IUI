<script lang="ts">
	import { DialogBackdrop, DialogClose, DialogContent as Base } from '@ui-sdk/svelte/dialog';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	// Comes with a backdrop and a close button.
	let {
		backdrop = true,
		closeButton = true,
		closeLabel = 'Close',
		children: content,
		...rest
	}: ComponentProps<typeof Base> & {
		backdrop?: boolean;
		closeButton?: boolean;
		closeLabel?: string;
	} = $props();
</script>

{#if backdrop}<DialogBackdrop />{/if}
<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		{#if closeButton}
			<DialogClose aria-label={closeLabel} data-variant="ghost" data-size="sm" class="iui-dialog-x">
				<Icon name="x" />
			</DialogClose>
		{/if}
	{/snippet}
</Base>
