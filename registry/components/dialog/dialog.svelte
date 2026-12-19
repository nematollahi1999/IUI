<script lang="ts">
	import type { ComponentProps, Snippet } from 'svelte';
	import { DialogRoot } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogRoot>, 'children' | 'open'> & {
		open?: boolean;
		children?: Snippet;
	};

	let { open = $bindable(), children, ...rest }: Props = $props();
</script>

<DialogRoot bind:open {...rest}>
	{@render children?.()}
</DialogRoot>
