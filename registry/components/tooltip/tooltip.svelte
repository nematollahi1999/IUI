<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { TooltipRoot } from './tooltip-parts';

	type Props = Omit<ComponentProps<typeof TooltipRoot>, 'children' | 'open'> & {
		open?: boolean;
		children?: Snippet;
	};

	let { open = $bindable(), children, ...rest }: Props = $props();
</script>

<TooltipRoot bind:open {...rest}>
	{@render children?.()}
</TooltipRoot>
