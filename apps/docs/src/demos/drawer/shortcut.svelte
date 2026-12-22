<script lang="ts">
	import {
		Drawer,
		DrawerClose,
		DrawerContent,
		DrawerShortcut,
		DrawerTitle,
		DrawerTrigger
	} from '#registry/components/drawer/index.ts';
</script>

<Drawer>
	<DrawerTrigger shortcut="mod+j">Filters <DrawerShortcut /></DrawerTrigger>
	<DrawerContent>
		<DrawerTitle>Filters</DrawerTitle>
		<DrawerClose>Done</DrawerClose>
	</DrawerContent>
</Drawer>
