<script lang="ts">
	import { ComboboxChip as Base, ComboboxChipRemove } from '@ui-sdk/svelte/combobox';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let {
		children: content,
		removeLabel = 'Remove',
		...rest
	}: ComponentProps<typeof Base> & { removeLabel?: string } = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		<ComboboxChipRemove aria-label={removeLabel}><Icon name="x" /></ComboboxChipRemove>
	{/snippet}
</Base>
