<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { PopoverRoot } from './popover-parts';

	type Props = Omit<ComponentProps<typeof PopoverRoot>, 'children' | 'open'> & {
		open?: boolean;
		children?: Snippet;
	};

	let { open = $bindable(), children, ...rest }: Props = $props();
</script>

<PopoverRoot bind:open {...rest}>
	{@render children?.()}
</PopoverRoot>
