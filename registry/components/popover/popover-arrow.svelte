<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { PopoverArrowPart } from './popover-parts';

	type Props = Omit<ComponentProps<typeof PopoverArrowPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<PopoverArrowPart
	{...rest}
	class={cn('size-2.5 rotate-45 border border-border bg-surface', className)}
/>
