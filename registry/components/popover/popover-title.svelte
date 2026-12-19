<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { PopoverTitlePart } from './popover-parts';

	type Props = Omit<ComponentProps<typeof PopoverTitlePart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<PopoverTitlePart
	{...rest}
	class={cn('text-start text-sm leading-snug font-semibold text-foreground', className)}
/>
