<script lang="ts">
	import { Radio as Base, RadioIndicator } from '@ui-sdk/svelte/radio';
	import type { ComponentProps } from 'svelte';

	// Draws itself. Pass children to compose the parts yourself.
	let {
		tone,
		children: content,
		...rest
	}: ComponentProps<typeof Base> & { tone?: 'neutral' } = $props();
</script>

<Base data-tone={tone} {...rest}>
	{#snippet children(state)}
		{#if content}
			{@render content(state)}
		{:else}
			<RadioIndicator />
		{/if}
	{/snippet}
</Base>
