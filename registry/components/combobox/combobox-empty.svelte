<script lang="ts">
	import type { Snippet } from 'svelte';
	import { combobox, type ComboboxEmptyState } from '@ui-sdk/core/combobox';
	import { comboboxEmpty } from '@ui-sdk/core/renderer';
	import { Part, usePart, type PartProps, type PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<PartProps<'div', ComboboxEmptyState>, 'class'> & {
		class?: ClassValue;
		children?: Snippet<[ComboboxEmptyState]>;
	};

	let { class: className, children, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof combobox> | undefined>(combobox);
	if (!owner) {
		throw new Error('<ComboboxEmpty> must be used inside <Combobox>.');
	}
	owner.instance.use(comboboxEmpty);
	const empty = usePart(owner, 'empty');
</script>

{#snippet whenEmpty(state: ComboboxEmptyState)}
	{#if state.empty}
		{#if children}{@render children(state)}{:else}No results found.{/if}
	{/if}
{/snippet}

<Part
	tag="div"
	part={empty}
	props={{
		...rest,
		class: cn('px-2 py-1.5 text-sm text-muted-foreground', className),
		children: whenEmpty
	}}
/>
