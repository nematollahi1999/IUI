<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		ScrollArea,
		ScrollAreaViewport,
		ScrollAreaContent,
		ScrollAreaScrollbar,
		ScrollAreaThumb
	} from '#registry/components/scroll-area/index.ts';
</script>

<ScrollArea>
	<ScrollAreaViewport role="region" aria-label="Release notes">
		<ScrollAreaContent>Content to scroll</ScrollAreaContent>
	</ScrollAreaViewport>
	<ScrollAreaScrollbar orientation="vertical">
		<ScrollAreaThumb />
	</ScrollAreaScrollbar>
</ScrollArea>
