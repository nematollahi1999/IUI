<script lang="ts">
	import { CollapsibleTrigger as Base } from '@ui-sdk/svelte/collapsible';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		<Icon name="chevron-down" />
	{/snippet}
</Base>
