<script lang="ts">
	import { AlertDialogBackdrop, AlertDialogContent as Base } from '@ui-sdk/svelte/alert-dialog';
	import type { ComponentProps } from 'svelte';

	// Comes with its backdrop.
	let {
		backdrop = true,
		children: content,
		...rest
	}: ComponentProps<typeof Base> & { backdrop?: boolean } = $props();
</script>

{#if backdrop}<AlertDialogBackdrop />{/if}
<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
	{/snippet}
</Base>
