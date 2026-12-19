<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DialogContentPart } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogContentPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DialogContentPart
	{...rest}
	class={cn(
		'fixed inset-0 z-50 m-auto grid w-[calc(100%-2rem)] max-w-lg',
		'max-h-[calc(100dvh-2rem)] content-start gap-4 overflow-y-auto',
		'rounded-lg border border-border bg-surface p-6 text-surface-foreground shadow-lg',
		'data-[starting-style]:scale-95 data-[starting-style]:opacity-0',
		'data-[ending-style]:scale-95 data-[ending-style]:opacity-0',
		'transition-[opacity,scale] duration-[var(--ui-duration-slow)] ease-[var(--ui-ease-out)]',
		className
	)}
/>
