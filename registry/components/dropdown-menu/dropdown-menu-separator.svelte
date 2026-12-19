<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DropdownMenuSeparatorPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuSeparatorPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DropdownMenuSeparatorPart {...rest} class={cn('-mx-1 my-1 h-px bg-border', className)} />
