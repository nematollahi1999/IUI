<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { DropdownMenuRoot } from './dropdown-menu-parts';

	type Props = Omit<ComponentProps<typeof DropdownMenuRoot>, 'children' | 'open'> & {
		open?: boolean;
		children?: Snippet;
	};

	let { open = $bindable(), children, ...rest }: Props = $props();
</script>

<DropdownMenuRoot bind:open {...rest}>
	{@render children?.()}
</DropdownMenuRoot>
