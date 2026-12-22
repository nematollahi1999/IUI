<script lang="ts">
	import {
		ScrollAreaPrimitive,
		ScrollAreaContent,
		ScrollAreaScrollbar,
		ScrollAreaScrollToEnd,
		ScrollAreaThumb,
		ScrollAreaViewport
	} from '#registry/components/scroll-area/index.ts';
	const lines = Array.from({ length: 40 }, (_, index) => index + 1);
</script>

<ScrollAreaPrimitive stickToEnd style="height: 12rem">
	<ScrollAreaViewport role="region" aria-label="Build log" tabindex={0}>
		<ScrollAreaContent>
			{#each lines as line (line)}
				<p>Step {line} finished.</p>
			{/each}
		</ScrollAreaContent>
	</ScrollAreaViewport>
	<ScrollAreaScrollbar orientation="vertical">
		<ScrollAreaThumb />
	</ScrollAreaScrollbar>
	<ScrollAreaScrollToEnd>Jump to latest</ScrollAreaScrollToEnd>
</ScrollAreaPrimitive>
