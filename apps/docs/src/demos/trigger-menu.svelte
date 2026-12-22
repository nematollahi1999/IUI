<script lang="ts">
	import {
		TriggerMenu,
		TriggerMenuContent,
		TriggerMenuEmpty,
		TriggerMenuInput,
		TriggerMenuItem,
		TriggerMenuList,
		type TriggerMenuDataItem
	} from '#registry/components/trigger-menu/index.ts';

	const cmds = [
		{ value: 'restart', label: 'Restart server' },
		{ value: 'logs', label: 'Open logs' },
		{ value: 'scale', label: 'Scale replicas' }
	];
</script>

<div class="d-w">
	<TriggerMenu triggers={[{ char: '/', type: 'command', items: cmds }]}>
		<TriggerMenuInput aria-label="Command" placeholder="Type / for commands" />
		<TriggerMenuContent>
			<TriggerMenuEmpty>No command found</TriggerMenuEmpty><TriggerMenuList>
				{#snippet children(
					state
				)}{#each state.items as TriggerMenuDataItem[] as c (c.value)}<TriggerMenuItem
							value={c.value}
							label={c.label}
						>
							{c.label}
						</TriggerMenuItem>{/each}{/snippet}
			</TriggerMenuList>
		</TriggerMenuContent>
	</TriggerMenu>
</div>
