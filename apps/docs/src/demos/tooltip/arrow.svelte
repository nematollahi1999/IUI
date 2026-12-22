<script lang="ts">
	import {
		Tooltip,
		TooltipArrow,
		TooltipContent,
		TooltipTrigger
	} from '#registry/components/tooltip/index.ts';
</script>

<Tooltip>
	<TooltipTrigger>Share</TooltipTrigger>
	<TooltipContent sideOffset={8}>
		<TooltipArrow />
		Anyone with the link can view
	</TooltipContent>
</Tooltip>
