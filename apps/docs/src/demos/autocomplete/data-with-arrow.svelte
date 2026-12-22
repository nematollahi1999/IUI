<script lang="ts">
	import type { ListData } from '@ui-sdk/core/listbox';
	import {
		Autocomplete,
		AutocompleteArrow,
		AutocompleteContent,
		AutocompleteInput,
		AutocompleteItems,
		AutocompleteLabel,
		AutocompleteList
	} from '#registry/components/autocomplete/index.ts';
	const items: ListData<string> = [
		{ type: 'group', label: 'Fruit', items: ['Apple', 'Banana', 'Cherry'] },
		{ type: 'separator' },
		{ type: 'group', label: 'Vegetables', items: ['Carrot', 'Fennel'] }
	];
</script>

<Autocomplete {items}>
	<div data-slot="stack">
		<AutocompleteLabel>Produce</AutocompleteLabel>
		<AutocompleteInput placeholder="e.g. Cherry" />
	</div>
	<AutocompleteContent sideOffset={8}>
		<AutocompleteArrow />
		<AutocompleteList>
			{#snippet children(state)}
				<AutocompleteItems items={state.items} />
			{/snippet}
		</AutocompleteList>
	</AutocompleteContent>
</Autocomplete>
