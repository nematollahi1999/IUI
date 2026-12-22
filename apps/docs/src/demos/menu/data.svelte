<script lang="ts">
	import { Menu, MenuContent, MenuItems, MenuTrigger } from '#registry/components/menu/index.ts';
	const items = [
		{ value: 'new', label: 'New file' },
		{ type: 'separator' as const },
		{ type: 'submenu' as const, label: 'Export as', items: ['PDF', 'Markdown'] }
	];
</script>

<Menu>
	<MenuTrigger>File</MenuTrigger>
	<MenuContent>
		<MenuItems {items} />
	</MenuContent>
</Menu>
