<script lang="ts">
	import {
		ScrollArea as Base,
		ScrollAreaContent,
		ScrollAreaScrollbar,
		ScrollAreaThumb,
		ScrollAreaViewport
	} from '@ui-sdk/svelte/scroll-area';
	import type { ComponentProps, Snippet } from 'svelte';

	// A whole scroll area around its content. Use ScrollAreaPrimitive to compose the parts.
	let {
		label,
		children,
		...rest
	}: Omit<ComponentProps<typeof Base>, 'children'> & { label: string; children?: Snippet } =
		$props();
</script>

<Base {...rest}>
	<ScrollAreaViewport role="region" aria-label={label}>
		<ScrollAreaContent>{@render children?.()}</ScrollAreaContent>
	</ScrollAreaViewport>
	<ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
</Base>
