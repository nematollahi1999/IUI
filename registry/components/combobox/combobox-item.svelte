<script lang="ts">
	import { ComboboxItem as Base, ComboboxItemIndicator } from '@ui-sdk/svelte/combobox';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		<ComboboxItemIndicator><Icon name="check" /></ComboboxItemIndicator>
	{/snippet}
</Base>
