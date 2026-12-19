<script lang="ts">
	import { combobox } from '@ui-sdk/core/combobox';
	import { comboboxTrigger } from '@ui-sdk/core/renderer';
	import { Part, usePart, type PartProps, type PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants } from '../button/button.variants';

	type Props = Omit<PartProps<'button'>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof combobox> | undefined>(combobox);
	if (!owner) {
		throw new Error('<ComboboxTrigger> must be used inside <Combobox>.');
	}
	owner.instance.use(comboboxTrigger);
	const trigger = usePart(owner, 'trigger');
</script>

<Part
	tag="button"
	part={trigger}
	props={{
		...rest,
		class: buttonVariants({ variant: 'ghost', size: 'icon', class: cn('shrink-0', className) })
	}}
/>
