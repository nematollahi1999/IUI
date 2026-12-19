<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants } from '../button/button.variants';
	import { DropdownMenuTriggerPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuTriggerPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DropdownMenuTriggerPart
	{...rest}
	class={buttonVariants({
		variant: 'outline',
		class: cn('data-[open]:bg-muted', className)
	})}
/>
