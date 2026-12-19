<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import type { SelectValueState } from '@ui-sdk/svelte/select';
	import { SelectValuePart } from './select-parts';

	type Props = Omit<ComponentProps<typeof SelectValuePart>, 'children'> & {
		placeholder?: string;
		children?: Snippet<[SelectValueState]>;
	};

	let { placeholder, children: valueChildren, ...rest }: Props = $props();
</script>

<SelectValuePart {...rest} {placeholder}>
	{#snippet children(state)}
		{#if valueChildren}
			{@render valueChildren(state)}
		{:else}
			{state.placeholder ? (placeholder ?? '') : state.label}
		{/if}
	{/snippet}
</SelectValuePart>
