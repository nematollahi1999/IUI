<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Menu, MenuContent, MenuItem, MenuTrigger } from '#registry/components/menu/index.ts';
	import { Menubar } from '#registry/components/menubar/index.ts';
</script>

<Menubar aria-label="Application">
	<Menu>
		<MenuTrigger>File</MenuTrigger>
		<MenuContent>
			<MenuItem>New file</MenuItem>
			<MenuItem>Open file</MenuItem>
		</MenuContent>
	</Menu>
	<Menu>
		<MenuTrigger>Edit</MenuTrigger>
		<MenuContent>
			<MenuItem>Undo</MenuItem>
			<MenuItem>Redo</MenuItem>
		</MenuContent>
	</Menu>
</Menubar>
