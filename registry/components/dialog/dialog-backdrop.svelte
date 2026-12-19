<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DialogBackdropPart } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogBackdropPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DialogBackdropPart
	{...rest}
	class={cn(
		'fixed inset-0 z-50 bg-overlay',
		'data-[ending-style]:opacity-0 data-[starting-style]:opacity-0',
		'transition-opacity duration-[var(--ui-duration-slow)] ease-[var(--ui-ease-out)]',
		className
	)}
/>
