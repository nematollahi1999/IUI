<script lang="ts">
	import { SelectTrigger as Base, SelectValue } from '@ui-sdk/svelte/select';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	// Shows the value by default. Pass children to render your own.
	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{#if content}{@render content(state)}{:else}<SelectValue />{/if}
		<Icon name="chevron-down" />
	{/snippet}
</Base>
