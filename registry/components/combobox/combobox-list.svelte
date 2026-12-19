<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ComboboxListPart } from './combobox-parts';

	type Props = Omit<ComponentProps<typeof ComboboxListPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<ComboboxListPart {...rest} class={cn('grid gap-0.5', className)} />
