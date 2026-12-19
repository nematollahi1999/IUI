<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { ComboboxInputPart } from './combobox-parts';

	type Props = Omit<ComponentProps<typeof ComboboxInputPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<ComboboxInputPart
	{...rest}
	class={cn(
		'flex h-[var(--ui-control-md)] w-full min-w-0 rounded-md border border-input bg-surface px-3 py-1 text-start text-sm text-surface-foreground shadow-xs transition-colors',
		'placeholder:text-muted-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:outline-destructive',
		'data-[open]:border-ring',
		'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-[var(--ui-disabled-opacity)]',
		className
	)}
/>
