<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { getContext } from 'svelte';
	import { cn } from 'tailwind-variants';
	import { GROUP_KEY } from './dropdown-menu-context';
	import { DropdownMenuGroupLabelPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuGroupLabelPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
	const group = getContext<string | undefined>(GROUP_KEY);
	if (!group) {
		throw new Error('<DropdownMenuLabel> must be used inside <DropdownMenuGroup>.');
	}
</script>

<DropdownMenuGroupLabelPart
	{...rest}
	{group}
	class={cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', className)}
/>
