<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Autocomplete,
		AutocompleteContent,
		AutocompleteInput,
		AutocompleteItem,
		AutocompleteLabel,
		AutocompleteList
	} from '#registry/components/autocomplete/index.ts';
</script>

<Autocomplete>
	<AutocompleteLabel>Fruit</AutocompleteLabel>
	<AutocompleteInput placeholder="Type a fruit…" />
	<AutocompleteContent>
		<AutocompleteList>
			<AutocompleteItem value="Apple">Apple</AutocompleteItem>
			<AutocompleteItem value="Banana">Banana</AutocompleteItem>
		</AutocompleteList>
	</AutocompleteContent>
</Autocomplete>
