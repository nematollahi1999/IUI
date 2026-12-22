<script lang="ts">
	import {
		SegmentedControl,
		SegmentedControlIndicator,
		SegmentedControlItem
	} from '#registry/components/segmented-control/index.ts';

	const ranges = [
		{ value: 'day', label: 'Day' },
		{ value: 'week', label: 'Week' },
		{ value: 'month', label: 'Month' },
		{ value: 'year', label: 'Year' }
	];
</script>

<SegmentedControl defaultValue="week" aria-label="Range">
	<SegmentedControlIndicator />
	{#each ranges as range (range.value)}
		<SegmentedControlItem value={range.value}>{range.label}</SegmentedControlItem>
	{/each}
</SegmentedControl>
