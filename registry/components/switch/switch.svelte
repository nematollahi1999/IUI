<script lang="ts">
	import { Switch as Base, SwitchThumb } from '@ui-sdk/svelte/switch';
	import type { ComponentProps } from 'svelte';

	// Draws itself. Pass children to compose the parts yourself.
	let {
		tone,
		checked = $bindable(),
		children: content,
		...rest
	}: ComponentProps<typeof Base> & { tone?: 'neutral' } = $props();
</script>

<Base data-tone={tone} bind:checked {...rest}>
	{#snippet children(state)}
		{#if content}
			{@render content(state)}
		{:else}
			<SwitchThumb />
		{/if}
	{/snippet}
</Base>
