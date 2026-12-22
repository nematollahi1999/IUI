<script lang="ts">
  import { Select, SelectTrigger, SelectContent, SelectItem } from "$lib/components/ui/select"
  import { Field, FieldLabel } from "$lib/components/ui/field"

  const regions = [
    { value: "fra", label: "Frankfurt" },
    { value: "hel", label: "Helsinki" },
    { value: "thr", label: "Tehran" },
    { value: "dxb", label: "Dubai" },
  ]
</script>

<div class="d-w"><Field><FieldLabel>Region</FieldLabel>
  <Select defaultValue="fra" defaultOpen>
    <SelectTrigger />
    <SelectContent>{#each regions as r (r.value)}<SelectItem value={r.value} label={r.label}>{r.label}</SelectItem>{/each}</SelectContent>
  </Select>
</Field></div>
