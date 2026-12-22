<script lang="ts">
	import { Toolbar, ToolbarButton, ToolbarSeparator } from '#registry/components/toolbar/index.ts';
	import { Toggle, ToggleIcon } from '#registry/components/toggle/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';
</script>

<Toolbar aria-label="Formatting">
	<Toggle aria-label="Bold" defaultPressed><ToggleIcon><Icon name="bold" /></ToggleIcon></Toggle>
	<Toggle aria-label="Italic"><ToggleIcon><Icon name="italic" /></ToggleIcon></Toggle>
	<Toggle aria-label="Underline"><ToggleIcon><Icon name="underline" /></ToggleIcon></Toggle>
	<ToolbarSeparator />
	<ToolbarButton aria-label="Insert link"><Icon name="link" /></ToolbarButton>
	<ToolbarButton>Comment</ToolbarButton>
</Toolbar>
