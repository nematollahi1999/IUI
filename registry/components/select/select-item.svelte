<script lang="ts">
	import type { PartProps } from '@ui-sdk/svelte/primitive';
	import type { SelectItemProps, SelectItemState } from '@ui-sdk/svelte/select';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { SelectItemPart } from './select-parts';

	type Props = Omit<PartProps<'div', SelectItemState>, 'class'> &
		SelectItemProps<string> & {
			class?: ClassValue;
		};

	let { class: className, ...rest }: Props = $props();
</script>

<SelectItemPart
	{...rest}
	class={cn(
		'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none',
		'data-[highlighted]:bg-muted',
		'data-[selected]:bg-muted data-[selected]:font-medium',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--ui-disabled-opacity)]',
		className
	)}
/>
