<script lang="ts">
	import type { PartProps } from '@ui-sdk/svelte/primitive';
	import type { TabsPanelProps, TabsPanelState } from '@ui-sdk/svelte/tabs';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { TabsPanelPart } from './tabs-parts';

	type Props = Omit<PartProps<'div', TabsPanelState>, 'class'> &
		TabsPanelProps & {
			class?: ClassValue;
		};

	let { class: className, ...rest }: Props = $props();
</script>

<TabsPanelPart
	{...rest}
	class={cn(
		'rounded-lg text-sm text-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		className
	)}
/>
