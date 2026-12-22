<script lang="ts">
	import { Listbox, ListboxItem } from '#registry/components/listbox/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
</script>

<Field>
	<FieldLabel>Email me about</FieldLabel><Listbox multiple defaultValue={['deploys', 'billing']}>
		{#each [['deploys', 'Deploys'], ['incidents', 'Incidents'], ['billing', 'Billing'], ['news', 'Product news']] as [v, l] (v)}<ListboxItem
				value={v}
			>
				{l}
			</ListboxItem>{/each}
	</Listbox>
</Field>
