<script lang="ts">
	import { MenuSubTrigger as Base } from '@ui-sdk/svelte/menu';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base {...rest}>
	{#snippet children(state)}
		{@render content?.(state)}
		<Icon name="chevron-right" mirror />
	{/snippet}
</Base>
