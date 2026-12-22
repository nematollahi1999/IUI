<script lang="ts">
	import {
		Command,
		CommandEmpty,
		CommandGroup,
		CommandGroupLabel,
		CommandInput,
		CommandItem,
		CommandList,
		CommandShortcut
	} from '#registry/components/command/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const cmds = [
		{ v: 'add', l: 'Add server', i: 'plus', s: 'mod+i' },
		{ v: 'logs', l: 'Open logs', i: 'activity', s: 'mod+l' },
		{ v: 'bill', l: 'Billing', i: 'card', s: 'mod+b' },
		{ v: 'settings', l: 'Settings', i: 'settings', s: 'mod+,' }
	] as const;
</script>

<Command>
	<CommandInput aria-label="Search" placeholder="Search or run a command" /><CommandEmpty>
		Nothing found.
	</CommandEmpty>
	<CommandList>
		<CommandGroup>
			<CommandGroupLabel>Servers</CommandGroupLabel>{#each cmds as c (c.v)}<CommandItem
					value={c.v}
					shortcut={c.s}
				>
					<Icon name={c.i} /><span>{c.l}</span><CommandShortcut>
						{#snippet children(state)}{state.text}{/snippet}
					</CommandShortcut>
				</CommandItem>{/each}
		</CommandGroup>
	</CommandList>
</Command>
