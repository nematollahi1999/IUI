<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DropdownMenuItemPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuItemPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DropdownMenuItemPart
	{...rest}
	class={cn(
		'relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none select-none',
		'data-[highlighted]:bg-muted',
		'data-[disabled]:pointer-events-none data-[disabled]:opacity-[var(--ui-disabled-opacity)]',
		'data-[destructive]:text-destructive data-[destructive]:data-[highlighted]:bg-destructive/10',
		className
	)}
/>
