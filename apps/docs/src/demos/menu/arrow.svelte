<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Menu,
		MenuArrow,
		MenuContent,
		MenuItem,
		MenuTrigger
	} from '#registry/components/menu/index.ts';
	import { useLog } from '../log';

	const log = useLog();
</script>

<Menu onAction={(value) => log(`Chose ${value}`)}>
	<MenuTrigger>Share</MenuTrigger>
	<MenuContent sideOffset={10}>
		<MenuArrow />
		<MenuItem value="copy">Copy link</MenuItem>
		<MenuItem value="email">Send by email</MenuItem>
		<MenuItem value="embed">Embed</MenuItem>
	</MenuContent>
</Menu>
