<script lang="ts">
	import { ListboxItem as Base, ListboxItemIndicator } from '@ui-sdk/svelte/listbox';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		<ListboxItemIndicator><Icon name="check" /></ListboxItemIndicator>
	{/snippet}
</Base>
