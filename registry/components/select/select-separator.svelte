<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { SelectSeparatorPart } from './select-parts';

	type Props = Omit<ComponentProps<typeof SelectSeparatorPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<SelectSeparatorPart {...rest} class={cn('-mx-1 my-1 h-px bg-border', className)} />
