<script lang="ts">
	import {
		TriggerMenu,
		TriggerMenuContent,
		TriggerMenuInput,
		TriggerMenuItems,
		TriggerMenuList
	} from '#registry/components/trigger-menu/index.ts';
	const items = ['Hollis', 'Ines', 'Kofi'];
</script>

<TriggerMenu triggers={[{ char: '@', items }]}>
	<TriggerMenuInput aria-label="Message" placeholder="Type @ to mention someone…" />
	<TriggerMenuContent>
		<TriggerMenuList>
			{#snippet children(state)}
				<TriggerMenuItems items={state.items as typeof items} />
			{/snippet}
		</TriggerMenuList>
	</TriggerMenuContent>
</TriggerMenu>
