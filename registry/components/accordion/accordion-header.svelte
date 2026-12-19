<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { AccordionHeaderPart } from './accordion-parts';

	type Props = Omit<ComponentProps<typeof AccordionHeaderPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<AccordionHeaderPart
	{...rest}
	class={cn('m-0 text-base leading-snug font-medium text-foreground', className)}
/>
