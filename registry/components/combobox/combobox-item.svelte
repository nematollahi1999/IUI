<script lang="ts">
	import { combobox, type ComboboxItemProps, type ComboboxItemState } from '@ui-sdk/core/combobox';
	import type { PartProps, PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext, setContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ITEM_KEY } from './combobox-context';
	import { ComboboxItemPart } from './combobox-parts';

	type Props = Omit<PartProps<'div', ComboboxItemState>, 'class'> &
		ComboboxItemProps<string> & {
			class?: ClassValue;
		};

	let { value, class: className, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof combobox> | undefined>(combobox);
	if (!owner) {
		throw new Error('<ComboboxItem> must be used inside <Combobox>.');
	}
	const key = $derived(owner.api.internal.keyOf(value));
	setContext(ITEM_KEY, () => key);
</script>

<ComboboxItemPart
	{...rest}
	{value}
	class={cn(
		'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none',
		'data-[highlighted]:bg-muted',
		'data-[selected]:bg-muted data-[selected]:font-medium',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--ui-disabled-opacity)]',
		className
	)}
/>
