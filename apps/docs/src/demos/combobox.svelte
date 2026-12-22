<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Combobox,
		ComboboxContent,
		ComboboxInput,
		ComboboxItem,
		ComboboxLabel,
		ComboboxList
	} from '#registry/components/combobox/index.ts';
</script>

<Combobox>
	<ComboboxLabel>Fruit</ComboboxLabel>
	<ComboboxInput placeholder="Search fruits…" />
	<ComboboxContent>
		<ComboboxList>
			<ComboboxItem value="apple">Apple</ComboboxItem>
			<ComboboxItem value="banana">Banana</ComboboxItem>
		</ComboboxList>
	</ComboboxContent>
</Combobox>
