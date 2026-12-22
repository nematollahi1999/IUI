<script lang="ts">
	import type { ListData } from '@ui-sdk/core/listbox';
	import {
		Select,
		SelectArrow,
		SelectContent,
		SelectItems,
		SelectLabel,
		SelectTrigger,
		SelectValue
	} from '#registry/components/select/index.ts';
	const items: ListData<string> = [
		{ type: 'group', label: 'Fruit', items: ['Apple', 'Banana', 'Cherry'] },
		{ type: 'separator' },
		{ type: 'group', label: 'Vegetables', items: ['Carrot', 'Fennel'] }
	];
</script>

<Select {items} placeholder="Select produce">
	<SelectLabel>Produce</SelectLabel>
	<SelectTrigger><SelectValue /></SelectTrigger>
	<SelectContent sideOffset={8}>
		<SelectArrow />
		<SelectItems {items} />
	</SelectContent>
</Select>
