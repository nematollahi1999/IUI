<script lang="ts">
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<
		HTMLButtonAttributes,
		'class' | 'type' | 'role' | 'aria-checked' | 'onclick'
	> & {
		class?: ClassValue;
		checked?: boolean;
		onclick?: (event: MouseEvent & { currentTarget: EventTarget & HTMLButtonElement }) => void;
	};

	let {
		class: className,
		checked = $bindable(false),
		disabled,
		onclick,
		...rest
	}: Props = $props();
</script>

<button
	type="button"
	role="switch"
	aria-checked={checked}
	{disabled}
	{...rest}
	onclick={(event) => {
		checked = !checked;
		onclick?.(event);
	}}
	class={cn(
		'inline-flex h-5 w-9 shrink-0 items-center rounded-full border border-transparent p-0.5 transition-colors',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'disabled:cursor-not-allowed disabled:opacity-[var(--ui-disabled-opacity)]',
		checked ? 'justify-end bg-primary' : 'justify-start bg-input',
		className
	)}
>
	<span aria-hidden="true" class="size-4 shrink-0 rounded-full bg-background shadow-xs"></span>
</button>
