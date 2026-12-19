<script lang="ts">
	import type { PartProps } from '@ui-sdk/svelte/primitive';
	import type { TabsTabProps, TabsTabState } from '@ui-sdk/svelte/tabs';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { TabsTabPart } from './tabs-parts';

	type Props = Omit<PartProps<'button', TabsTabState>, 'class'> &
		TabsTabProps & {
			class?: ClassValue;
		};

	let { class: className, ...rest }: Props = $props();
</script>

<TabsTabPart
	{...rest}
	class={cn(
		'inline-flex items-center justify-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors select-none',
		'text-muted-foreground hover:text-foreground',
		'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
		'data-[selected]:bg-surface data-[selected]:text-foreground data-[selected]:shadow-xs',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--ui-disabled-opacity)]',
		'data-[orientation=vertical]:justify-start',
		className
	)}
/>
