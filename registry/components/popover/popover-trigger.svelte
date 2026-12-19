<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants } from '../button/button.variants';
	import { PopoverTriggerPart } from './popover-parts';

	type Props = Omit<ComponentProps<typeof PopoverTriggerPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<PopoverTriggerPart
	{...rest}
	class={buttonVariants({
		variant: 'outline',
		class: cn('data-[open]:bg-muted', className)
	})}
/>
