<script lang="ts">
	import { DrawerBackdrop, DrawerContent as Base } from '@ui-sdk/svelte/drawer';
	import type { ComponentProps } from 'svelte';

	// Comes with a backdrop and a grip.
	let {
		backdrop = true,
		grip = true,
		children: content,
		...rest
	}: ComponentProps<typeof Base> & { backdrop?: boolean; grip?: boolean } = $props();
</script>

{#if backdrop}<DrawerBackdrop />{/if}
<Base {...rest}>
	{#snippet children(state)}
		{#if grip}<div class="iui-grip" aria-hidden="true"></div>{/if}
		{@render content?.(state)}
	{/snippet}
</Base>
