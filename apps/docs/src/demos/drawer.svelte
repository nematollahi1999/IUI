<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Drawer,
		DrawerBackdrop,
		DrawerClose,
		DrawerContent,
		DrawerDescription,
		DrawerTitle,
		DrawerTrigger
	} from '#registry/components/drawer/index.ts';
</script>

<Drawer>
	<DrawerTrigger>Filters</DrawerTrigger>
	<DrawerBackdrop />
	<DrawerContent>
		<DrawerTitle>Filters</DrawerTitle>
		<DrawerDescription>Narrow down the results.</DrawerDescription>
		<DrawerClose>Done</DrawerClose>
	</DrawerContent>
</Drawer>
