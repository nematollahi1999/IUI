<script lang="ts">
	import { combobox } from '@ui-sdk/core/combobox';
	import type { ComboboxClearProps, ComboboxClearState } from '@ui-sdk/core/combobox';
	import { comboboxClear } from '@ui-sdk/core/renderer';
	import { Part, usePart, type PartProps, type PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants } from '../button/button.variants';

	type Props = Omit<PartProps<'button', ComboboxClearState>, 'class'> &
		ComboboxClearProps & {
			class?: ClassValue;
		};

	let { keepMounted, class: className, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof combobox> | undefined>(combobox);
	if (!owner) {
		throw new Error('<ComboboxClear> must be used inside <Combobox>.');
	}
	owner.instance.use(comboboxClear);
	const clear = usePart(owner, 'clear', () => ({ keepMounted }));
</script>

{#if clear.present}
	<Part
		tag="button"
		part={clear}
		props={{
			...rest,
			class: buttonVariants({
				variant: 'ghost',
				size: 'icon',
				class: cn('size-8 shrink-0', className)
			})
		}}
	/>
{/if}
