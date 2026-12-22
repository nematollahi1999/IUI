<script lang="ts">
	import {
		Menu,
		MenuContent,
		MenuItem,
		MenuShortcut,
		MenuTrigger
	} from '#registry/components/menu/index.ts';
</script>

<Menu>
	<MenuTrigger>Edit</MenuTrigger>
	<MenuContent>
		<MenuItem value="copy" shortcut="mod+c">Copy <MenuShortcut /></MenuItem>
		<MenuItem value="paste" shortcut="mod+v">Paste <MenuShortcut /></MenuItem>
	</MenuContent>
</Menu>
