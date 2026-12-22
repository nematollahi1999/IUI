<script lang="ts">
	import { Tooltip, TooltipContent, TooltipTrigger } from '#registry/components/tooltip/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<div style="padding:44px 0 0 40px">
	<Tooltip>
		<TooltipTrigger data-variant="outline" aria-label="Copy ID">
			<Icon name="copy" />
		</TooltipTrigger><TooltipContent>Copy ID</TooltipContent>
	</Tooltip>
</div>
