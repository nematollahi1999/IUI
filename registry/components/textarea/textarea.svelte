<script lang="ts">
	import type { ClassValue, HTMLTextareaAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<HTMLTextareaAttributes, 'class' | 'value'> & {
		class?: ClassValue;
		value?: string | number | null;
	};

	let { class: className, value = $bindable(), rows = 3, ...rest }: Props = $props();
</script>

<textarea
	bind:value
	{rows}
	{...rest}
	class={cn(
		'flex min-h-20 w-full min-w-0 rounded-md border border-input bg-surface px-3 py-2 text-sm text-surface-foreground shadow-xs transition-colors',
		'placeholder:text-muted-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'aria-[invalid=true]:border-destructive aria-[invalid=true]:focus-visible:outline-destructive',
		'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-[var(--ui-disabled-opacity)]',
		className
	)}></textarea>
