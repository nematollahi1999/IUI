<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { AccordionPanelPart } from './accordion-parts';

	type Props = Omit<ComponentProps<typeof AccordionPanelPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<AccordionPanelPart {...rest} class={cn('pb-3 text-sm text-muted-foreground', className)} />
