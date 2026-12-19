<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { TooltipContentPart } from './tooltip-parts';

	type Props = Omit<ComponentProps<typeof TooltipContentPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<TooltipContentPart
	{...rest}
	class={cn(
		'z-50 max-w-xs rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs text-surface-foreground shadow-md',
		'[transform-origin:var(--transform-origin)]',
		'data-[starting-style]:scale-95 data-[starting-style]:opacity-0',
		'data-[ending-style]:scale-95 data-[ending-style]:opacity-0',
		'transition-[opacity,scale] duration-[var(--ui-duration-fast)] ease-[var(--ui-ease-out)]',
		'data-[instant]:transition-none',
		className
	)}
/>
