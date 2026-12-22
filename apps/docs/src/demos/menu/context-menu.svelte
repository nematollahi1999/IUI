<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Menu,
		MenuContent,
		MenuContextTrigger,
		MenuItem,
		MenuSeparator
	} from '#registry/components/menu/index.ts';
	import { useLog } from '../log';

	const log = useLog();
</script>

<Menu onAction={(value) => log(`Chose ${value}`)}>
	<MenuContextTrigger tabindex={0}>Right-click or long-press here</MenuContextTrigger>
	<MenuContent>
		<MenuItem value="back">Back</MenuItem>
		<MenuItem value="forward" disabled>Forward</MenuItem>
		<MenuItem value="reload">Reload</MenuItem>
		<MenuSeparator />
		<MenuItem value="save">Save page as…</MenuItem>
		<MenuItem value="print">Print…</MenuItem>
	</MenuContent>
</Menu>
