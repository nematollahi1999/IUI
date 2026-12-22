<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Waterfall,
		WaterfallBar,
		WaterfallRow,
		WaterfallRowHeader,
		type WaterfallData
	} from '#registry/components/waterfall/index.ts';

	const requests: WaterfallData = [
		{ value: 'document', label: '/', start: 0, duration: 182 },
		{ value: 'script', label: 'app.js', start: 192, duration: 410 }
	];
</script>

<Waterfall aria-label="Network requests" items={requests}>
	{#each requests as request (request.value)}
		<WaterfallRow value={request.value}>
			<WaterfallRowHeader>{request.label}</WaterfallRowHeader>
			<WaterfallBar />
		</WaterfallRow>
	{/each}
</Waterfall>
