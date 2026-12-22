<script lang="ts">
	import {
		HoverCard,
		HoverCardContent,
		HoverCardTrigger
	} from '#registry/components/hover-card/index.ts';
	import { Avatar, AvatarFallback } from '#registry/components/avatar/index.ts';
</script>

<HoverCard>
	<HoverCardTrigger href="#">@sara</HoverCardTrigger><HoverCardContent align="start">
		<div class="d-row" style="flex-wrap:nowrap;align-items:flex-start">
			<Avatar data-tone="brand"><AvatarFallback>SM</AvatarFallback></Avatar>
			<div>
				<strong style="font-weight:600">Sara Moradi</strong>
				<div class="d-muted">Runs the infrastructure team. On call this week.</div>
			</div>
		</div>
	</HoverCardContent>
</HoverCard>
