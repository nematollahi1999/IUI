<script lang="ts">
	import {
		Autocomplete,
		AutocompleteContent,
		AutocompleteEmpty,
		AutocompleteInput,
		AutocompleteItem,
		AutocompleteLabel,
		AutocompleteList
	} from '#registry/components/autocomplete/index.ts';
</script>

<div class="d-w">
	<Autocomplete defaultValue="web">
		<div class="d-stack" style="gap:6px">
			<AutocompleteLabel>Find a server</AutocompleteLabel><AutocompleteInput />
		</div>
		<AutocompleteContent>
			<AutocompleteEmpty>No servers found.</AutocompleteEmpty>
			<AutocompleteList>
				{#each ['web-01', 'web-02', 'web-03', 'worker-01', 'db-01'] as s (s)}<AutocompleteItem
						value={s}
					>
						{s}
					</AutocompleteItem>{/each}
			</AutocompleteList>
		</AutocompleteContent>
	</Autocomplete>
</div>
