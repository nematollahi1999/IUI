<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { TabsListPart } from './tabs-parts';

	type Props = Omit<ComponentProps<typeof TabsListPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<TabsListPart
	{...rest}
	class={cn(
		'inline-flex h-10 w-fit items-center justify-center gap-1 rounded-lg bg-muted p-1 text-muted-foreground',
		'data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
		className
	)}
/>
