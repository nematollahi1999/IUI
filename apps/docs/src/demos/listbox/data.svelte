<script lang="ts">
	import type { ListData } from '@ui-sdk/core/listbox';
	import { Listbox, ListboxItems } from '#registry/components/listbox/index.ts';
	const items: ListData<string> = [
		{ type: 'group', label: 'Fruit', items: ['Apple', 'Banana', 'Cherry'] },
		{ type: 'separator' },
		{ type: 'group', label: 'Vegetables', items: ['Carrot', 'Fennel'] }
	];
</script>

<Listbox {items} aria-label="Produce">
	<ListboxItems {items} />
</Listbox>
