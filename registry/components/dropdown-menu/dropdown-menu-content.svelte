<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DropdownMenuContentPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuContentPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DropdownMenuContentPart
	{...rest}
	class={cn(
		'z-50 max-h-[var(--available-height)] min-w-48 overflow-y-auto',
		'rounded-lg border border-border bg-surface p-1 text-surface-foreground shadow-md outline-none',
		'[transform-origin:var(--transform-origin)]',
		'data-[starting-style]:scale-95 data-[starting-style]:opacity-0',
		'data-[ending-style]:scale-95 data-[ending-style]:opacity-0',
		'transition-[opacity,scale] duration-[var(--ui-duration-fast)] ease-[var(--ui-ease-out)]',
		className
	)}
/>
