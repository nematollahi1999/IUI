<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { PopoverContentPart } from './popover-parts';

	type Props = Omit<ComponentProps<typeof PopoverContentPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<PopoverContentPart
	{...rest}
	class={cn(
		'z-50 grid w-80 max-w-[calc(100vw-2rem)] gap-3',
		'max-h-[var(--available-height)] overflow-y-auto',
		'rounded-lg border border-border bg-surface p-4 text-surface-foreground shadow-md outline-none',
		'[transform-origin:var(--transform-origin)]',
		'data-[starting-style]:scale-95 data-[starting-style]:opacity-0',
		'data-[ending-style]:scale-95 data-[ending-style]:opacity-0',
		'transition-[opacity,scale] duration-[var(--ui-duration-normal)] ease-[var(--ui-ease-out)]',
		className
	)}
/>
