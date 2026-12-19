<script lang="ts">
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<HTMLInputAttributes, 'class' | 'value'> & {
		class?: ClassValue;
		value?: string | number | null;
	};

	let { class: className, value = $bindable(), type = 'text', ...rest }: Props = $props();
</script>

<input
	{type}
	bind:value
	{...rest}
	class={cn(
		'flex h-[var(--ui-control-md)] w-full min-w-0 rounded-md border border-input bg-surface px-3 py-1 text-sm text-surface-foreground shadow-xs transition-colors',
		'placeholder:text-muted-foreground',
		'file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:outline-destructive',
		'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-[var(--ui-disabled-opacity)]',
		className
	)}
/>
