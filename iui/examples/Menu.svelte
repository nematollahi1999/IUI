<script lang="ts">
  import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from "$lib/components/ui/menu"
  import { Icon } from "$lib/components/ui/icon"
</script>

<Menu defaultOpen><MenuTrigger data-variant="outline">Actions<Icon name="chevron-down" /></MenuTrigger><MenuContent style="width:14rem"><MenuItem value="edit" shortcut="mod+e"><Icon name="edit" />Edit<MenuShortcut /></MenuItem><MenuItem value="copy" shortcut="mod+d"><Icon name="copy" />Duplicate<MenuShortcut /></MenuItem><MenuItem value="logs"><Icon name="activity" />Open logs</MenuItem><MenuItem value="move" disabled><Icon name="folder" />Move</MenuItem><MenuSeparator /><MenuItem value="delete" destructive><Icon name="trash" />Terminate</MenuItem></MenuContent></Menu>
