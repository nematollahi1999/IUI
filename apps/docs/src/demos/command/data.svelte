<script lang="ts">
	import type { ListData } from '@ui-sdk/core/listbox';
	import {
		Command,
		CommandInput,
		CommandItems,
		CommandList
	} from '#registry/components/command/index.ts';
	const items: ListData<string> = [
		{ type: 'group', label: 'Fruit', items: ['Apple', 'Banana', 'Cherry'] },
		{ type: 'separator' },
		{ type: 'group', label: 'Vegetables', items: ['Carrot', 'Fennel'] }
	];
</script>

<Command {items}>
	<CommandInput aria-label="Search produce" placeholder="Search produce…" />
	<CommandList>
		{#snippet children(state)}
			<CommandItems items={state.items as typeof items} />
		{/snippet}
	</CommandList>
</Command>
