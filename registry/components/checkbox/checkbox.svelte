<script lang="ts">
	import type { ClassValue, HTMLInputAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<HTMLInputAttributes, 'class' | 'type' | 'checked' | 'indeterminate'> & {
		class?: ClassValue;
		checked?: boolean;
		indeterminate?: boolean;
	};

	let {
		class: className,
		checked = $bindable(false),
		indeterminate = $bindable(false),
		...rest
	}: Props = $props();
</script>

<span class={cn('relative inline-flex size-4 shrink-0 align-middle', className)}>
	<input
		type="checkbox"
		bind:checked
		bind:indeterminate
		{...rest}
		class={cn(
			'peer size-4 appearance-none rounded-xs border border-input bg-surface shadow-xs transition-colors',
			'checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary',
			'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
			'disabled:cursor-not-allowed disabled:opacity-[var(--ui-disabled-opacity)]'
		)}
	/>
	{#if indeterminate}
		<svg
			viewBox="0 0 16 16"
			fill="none"
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 hidden size-4 text-primary-foreground peer-indeterminate:block peer-disabled:opacity-[var(--ui-disabled-opacity)]"
		>
			<path d="M4 8h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
		</svg>
	{:else}
		<svg
			viewBox="0 0 16 16"
			fill="none"
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 hidden size-4 text-primary-foreground peer-checked:block peer-disabled:opacity-[var(--ui-disabled-opacity)]"
		>
			<path
				d="m3.5 8.5 3 3 6-6.5"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		</svg>
	{/if}
</span>
