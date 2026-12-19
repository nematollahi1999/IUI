<script lang="ts">
	import { combobox } from '@ui-sdk/core/combobox';
	import type {
		ComboboxItemIndicatorProps,
		ComboboxItemIndicatorState
	} from '@ui-sdk/core/combobox';
	import { comboboxItemIndicator } from '@ui-sdk/core/renderer';
	import { Part, usePart, type PartProps, type PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ITEM_KEY } from './combobox-context';

	type Props = Omit<PartProps<'span', ComboboxItemIndicatorState>, 'class'> &
		ComboboxItemIndicatorProps & {
			class?: ClassValue;
		};

	let { keepMounted, class: className, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof combobox> | undefined>(combobox);
	if (!owner) {
		throw new Error('<ComboboxItemIndicator> must be used inside <Combobox>.');
	}
	const itemKey = getContext<(() => string) | undefined>(ITEM_KEY);
	if (!itemKey) {
		throw new Error('<ComboboxItemIndicator> must be used inside <ComboboxItem>.');
	}
	owner.instance.use(comboboxItemIndicator);
	const indicator = usePart(owner, 'item-indicator', () => ({
		id: itemKey(),
		item: itemKey(),
		keepMounted
	}));
</script>

{#if indicator.present}
	<Part
		tag="span"
		part={indicator}
		props={{
			...rest,
			class: cn('ms-auto inline-flex size-4 shrink-0 items-center justify-center', className)
		}}
	/>
{/if}
