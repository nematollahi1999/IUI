<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		SegmentedControl,
		SegmentedControlIndicator,
		SegmentedControlItem
	} from '#registry/components/segmented-control/index.ts';
</script>

<SegmentedControl aria-label="View" defaultValue="list">
	<SegmentedControlIndicator />
	<SegmentedControlItem value="list">List</SegmentedControlItem>
	<SegmentedControlItem value="grid">Grid</SegmentedControlItem>
</SegmentedControl>
