<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Timeline,
		TimelineConnector,
		TimelineDescription,
		TimelineItem,
		TimelineMarker,
		TimelineTime,
		TimelineTitle
	} from '#registry/components/timeline/index.ts';
</script>

<Timeline aria-label="Activity">
	<TimelineItem>
		<TimelineMarker />
		<TimelineConnector />
		<TimelineTitle>Deployed to production</TimelineTitle>
		<TimelineTime datetime="2026-11-10T14:32">2:32 PM</TimelineTime>
		<TimelineDescription>Version 2.4.1 is live.</TimelineDescription>
	</TimelineItem>
</Timeline>
