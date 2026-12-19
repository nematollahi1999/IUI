<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ComboboxLabelPart } from './combobox-parts';

	type Props = Omit<ComponentProps<typeof ComboboxLabelPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<ComboboxLabelPart
	{...rest}
	class={cn(
		'mb-1.5 block text-sm font-medium text-foreground',
		'data-[disabled]:opacity-[var(--ui-disabled-opacity)]',
		className
	)}
/>
