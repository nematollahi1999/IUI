<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { setContext } from 'svelte';
	import { cn } from 'tailwind-variants';
	import { GROUP_KEY } from './dropdown-menu-context';
	import { DropdownMenuGroupPart } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuGroupPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
	const id = $props.id();
	setContext(GROUP_KEY, id);
</script>

<DropdownMenuGroupPart {...rest} {id} class={cn('', className)} />
