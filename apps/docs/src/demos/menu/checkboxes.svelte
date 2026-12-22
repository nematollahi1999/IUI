<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {} from '@lucide/svelte';
	import {
		Menu,
		MenuCheckboxItem,
		MenuContent,
		MenuGroup,
		MenuGroupLabel,
		MenuSeparator,
		MenuTrigger
	} from '#registry/components/menu/index.ts';
	import { useLog } from '../log';

	const log = useLog();
</script>

<Menu onCheckedChange={(checked, details) => log(`${details.value} ${checked ? 'on' : 'off'}`)}>
	<MenuTrigger>View</MenuTrigger>
	<MenuContent>
		<MenuGroup>
			<MenuGroupLabel>Appearance</MenuGroupLabel>
			<MenuCheckboxItem value="status-bar" defaultChecked>Status bar</MenuCheckboxItem>
			<MenuCheckboxItem value="minimap">Minimap</MenuCheckboxItem>
		</MenuGroup>
		<MenuSeparator />
		<MenuCheckboxItem value="line-numbers" defaultChecked>Line numbers</MenuCheckboxItem>
		<MenuCheckboxItem value="word-wrap">Word wrap</MenuCheckboxItem>
	</MenuContent>
</Menu>
