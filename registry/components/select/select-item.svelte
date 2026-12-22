<script lang="ts">
	import { SelectItem as Base, SelectItemIndicator } from '@ui-sdk/svelte/select';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		<SelectItemIndicator><Icon name="check" /></SelectItemIndicator>
	{/snippet}
</Base>
