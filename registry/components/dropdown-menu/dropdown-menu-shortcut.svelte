<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DropdownMenuShortcutPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuShortcutPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DropdownMenuShortcutPart
	{...rest}
	class={cn('ms-auto font-mono text-xs tracking-widest text-muted-foreground', className)}
/>
