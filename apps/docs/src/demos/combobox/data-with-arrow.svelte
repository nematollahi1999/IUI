<script lang="ts">
	import type { ListData } from '@ui-sdk/core/listbox';
	import {
		Combobox,
		ComboboxArrow,
		ComboboxContent,
		ComboboxInput,
		ComboboxItems,
		ComboboxLabel,
		ComboboxList
	} from '#registry/components/combobox/index.ts';
	const items: ListData<string> = [
		{ type: 'group', label: 'Fruit', items: ['Apple', 'Banana', 'Cherry'] },
		{ type: 'separator' },
		{ type: 'group', label: 'Vegetables', items: ['Carrot', 'Fennel'] }
	];
</script>

<Combobox {items}>
	<div data-slot="stack">
		<ComboboxLabel>Produce</ComboboxLabel>
		<ComboboxInput placeholder="Search produce…" />
	</div>
	<ComboboxContent sideOffset={8}>
		<ComboboxArrow />
		<ComboboxList>
			{#snippet children(state)}
				<ComboboxItems items={state.items as typeof items} />
			{/snippet}
		</ComboboxList>
	</ComboboxContent>
</Combobox>
