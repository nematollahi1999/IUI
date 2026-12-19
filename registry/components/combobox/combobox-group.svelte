<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ComboboxGroupPart } from './combobox-parts';

	type Props = Omit<ComponentProps<typeof ComboboxGroupPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<ComboboxGroupPart {...rest} class={cn('py-1', className)} />
