<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { SelectTriggerPart } from './select-parts';

	type Props = Omit<ComponentProps<typeof SelectTriggerPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<SelectTriggerPart
	{...rest}
	class={cn(
		'flex h-[var(--ui-control-md)] w-full min-w-0 items-center justify-between gap-2 rounded-md border border-input bg-surface px-3 py-1 text-start text-sm text-surface-foreground shadow-xs transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:outline-destructive',
		'data-[placeholder]:text-muted-foreground',
		'data-[open]:border-ring',
		'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-[var(--ui-disabled-opacity)]',
		'[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
		className
	)}
/>
