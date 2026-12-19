<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ComboboxSeparatorPart } from './combobox-parts';

	type Props = Omit<ComponentProps<typeof ComboboxSeparatorPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<ComboboxSeparatorPart {...rest} class={cn('my-1 h-px bg-border', className)} />
