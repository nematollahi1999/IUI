<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { SelectLabelPart } from './select-parts';

	type Props = Omit<ComponentProps<typeof SelectLabelPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<SelectLabelPart {...rest} class={cn('text-sm font-medium text-foreground', className)} />
