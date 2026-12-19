<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { AccordionTriggerPart } from './accordion-parts';

	type Props = Omit<ComponentProps<typeof AccordionTriggerPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<AccordionTriggerPart
	{...rest}
	class={cn(
		'flex w-full items-center justify-between gap-3 rounded-md py-3 text-start text-sm font-medium text-foreground transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--ui-disabled-opacity)]',
		'[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-[var(--ui-duration-fast)]',
		'data-[open]:[&>svg]:rotate-180',
		className
	)}
/>
