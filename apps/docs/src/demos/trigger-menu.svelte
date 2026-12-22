<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		TriggerMenu,
		TriggerMenuContent,
		TriggerMenuInput,
		TriggerMenuItem,
		TriggerMenuList
	} from '#registry/components/trigger-menu/index.ts';
</script>

<TriggerMenu triggers={[{ char: '@' }]}>
	<TriggerMenuInput aria-label="Message" placeholder="Type @ to mention someone…" />
	<TriggerMenuContent>
		<TriggerMenuList>
			<TriggerMenuItem value="hollis" label="Hollis Grant">Hollis Grant</TriggerMenuItem>
			<TriggerMenuItem value="ines" label="Inès Moreau">Inès Moreau</TriggerMenuItem>
		</TriggerMenuList>
	</TriggerMenuContent>
</TriggerMenu>
