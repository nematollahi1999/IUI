<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { TabsRoot } from './tabs-parts';

	type Props = Omit<ComponentProps<typeof TabsRoot>, 'children' | 'value' | 'class'> & {
		value?: string | null;
		class?: ClassValue;
		children?: Snippet;
	};

	let { value = $bindable(), class: className, children, ...rest }: Props = $props();
</script>

<TabsRoot bind:value {...rest} class={cn('flex flex-col gap-3', className)}>
	{@render children?.()}
</TabsRoot>
