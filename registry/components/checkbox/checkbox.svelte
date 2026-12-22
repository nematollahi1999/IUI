<script lang="ts">
	import { Checkbox as Base, CheckboxIndicator } from '@ui-sdk/svelte/checkbox';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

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
			<CheckboxIndicator>
				<Icon name="check" data-show="on" />
				<Icon name="minus" data-show="mixed" />
			</CheckboxIndicator>
		{/if}
	{/snippet}
</Base>
