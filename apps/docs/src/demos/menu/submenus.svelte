<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {} from '@lucide/svelte';
	import {
		Menu,
		MenuContent,
		MenuItem,
		MenuSeparator,
		MenuSub,
		MenuSubContent,
		MenuSubTrigger,
		MenuTrigger
	} from '#registry/components/menu/index.ts';
	import { useLog } from '../log';

	const log = useLog();
</script>

<Menu onAction={(value) => log(`Chose ${value}`)}>
	<MenuTrigger>Edit</MenuTrigger>
	<MenuContent>
		<MenuItem value="undo" shortcut="mod+z">Undo</MenuItem>
		<MenuItem value="redo" shortcut="mod+shift+z">Redo</MenuItem>
		<MenuSeparator />
		<MenuSub>
			<MenuSubTrigger>Find</MenuSubTrigger>
			<MenuSubContent>
				<MenuItem value="find" shortcut="mod+f">Find…</MenuItem>
				<MenuItem value="find-next" shortcut="mod+g">Find next</MenuItem>
				<MenuItem value="find-previous" shortcut="mod+shift+g">Find previous</MenuItem>
			</MenuSubContent>
		</MenuSub>
		<MenuSub>
			<MenuSubTrigger>Transform</MenuSubTrigger>
			<MenuSubContent>
				<MenuSub>
					<MenuSubTrigger>Case</MenuSubTrigger>
					<MenuSubContent>
						<MenuItem value="uppercase">Uppercase</MenuItem>
						<MenuItem value="lowercase">Lowercase</MenuItem>
					</MenuSubContent>
				</MenuSub>
				<MenuItem value="trim">Trim whitespace</MenuItem>
			</MenuSubContent>
		</MenuSub>
	</MenuContent>
</Menu>
