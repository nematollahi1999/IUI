<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants } from '../button/button.variants';
	import { TooltipTriggerPart } from './tooltip-parts';

	type Props = Omit<ComponentProps<typeof TooltipTriggerPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<TooltipTriggerPart
	{...rest}
	class={buttonVariants({ variant: 'outline', class: cn(className) })}
/>
