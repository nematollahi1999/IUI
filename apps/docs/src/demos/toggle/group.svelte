<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { BoldIcon, ItalicIcon, UnderlineIcon } from '@lucide/svelte';
	import { Toggle, ToggleGroup, ToggleIcon } from '#registry/components/toggle/index.ts';
</script>

<ToggleGroup multiple aria-label="Text formatting">
	<Toggle value="bold" aria-label="Bold">
		<ToggleIcon>
			<BoldIcon />
		</ToggleIcon>
	</Toggle>
	<Toggle value="italic" aria-label="Italic">
		<ToggleIcon>
			<ItalicIcon />
		</ToggleIcon>
	</Toggle>
	<Toggle value="underline" aria-label="Underline">
		<ToggleIcon>
			<UnderlineIcon />
		</ToggleIcon>
	</Toggle>
</ToggleGroup>
