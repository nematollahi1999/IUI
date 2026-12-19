<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { PopoverDescriptionPart } from './popover-parts';

	type Props = Omit<ComponentProps<typeof PopoverDescriptionPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<PopoverDescriptionPart
	{...rest}
	class={cn('text-start text-sm text-muted-foreground', className)}
/>
