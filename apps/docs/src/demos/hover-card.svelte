<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		HoverCard,
		HoverCardContent,
		HoverCardTrigger
	} from '#registry/components/hover-card/index.ts';
</script>

<HoverCard>
	<HoverCardTrigger href="/people/hollis">@hollis</HoverCardTrigger>
	<HoverCardContent>
		<p>Hollis Grant</p>
		<p>Design engineer on the payments team.</p>
	</HoverCardContent>
</HoverCard>
