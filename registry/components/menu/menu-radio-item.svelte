<script lang="ts">
	import { MenuRadioItem as Base, MenuItemIndicator } from '@ui-sdk/svelte/menu';
	import type { ComponentProps } from 'svelte';

	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		<MenuItemIndicator />
		{@render content?.(state)}
	{/snippet}
</Base>
