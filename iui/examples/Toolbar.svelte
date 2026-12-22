<script lang="ts">
  import { Toolbar, ToolbarButton, ToolbarSeparator } from "$lib/components/ui/toolbar"
  import { Toggle, ToggleIcon } from "$lib/components/ui/toggle"
  import { Icon } from "$lib/components/ui/icon"
</script>

<Toolbar aria-label="Formatting">
  <Toggle aria-label="Bold" defaultPressed><ToggleIcon><Icon name="bold" /></ToggleIcon></Toggle>
  <Toggle aria-label="Italic"><ToggleIcon><Icon name="italic" /></ToggleIcon></Toggle>
  <Toggle aria-label="Underline"><ToggleIcon><Icon name="underline" /></ToggleIcon></Toggle>
  <ToolbarSeparator />
  <ToolbarButton aria-label="Insert link"><Icon name="link" /></ToolbarButton>
  <ToolbarButton>Comment</ToolbarButton>
</Toolbar>
