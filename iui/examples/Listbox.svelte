<script lang="ts">
  import { Listbox, ListboxItem } from "$lib/components/ui/listbox"
  import { Field, FieldLabel } from "$lib/components/ui/field"
</script>

<Field><FieldLabel>Email me about</FieldLabel><Listbox multiple defaultValue={["deploys", "billing"]}>{#each [["deploys", "Deploys"], ["incidents", "Incidents"], ["billing", "Billing"], ["news", "Product news"]] as [v, l] (v)}<ListboxItem value={v}>{l}</ListboxItem>{/each}</Listbox></Field>
