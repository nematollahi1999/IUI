<script lang="ts">
  import { Radio, RadioGroup } from "$lib/components/ui/radio"
</script>

<div class="d-row" style="align-items:flex-start;gap:40px">
  <RadioGroup defaultValue="std" aria-label="Plan">{#each [["free", "Free"], ["std", "Standard"], ["pro", "Pro"]] as [v, l] (v)}<label><Radio value={v} />{l}</label>{/each}</RadioGroup>
  <RadioGroup defaultValue="a" aria-label="Neutral" data-tone="neutral"><label><Radio value="a" />Neutral tone</label><label><Radio value="b" disabled />Disabled</label></RadioGroup>
</div>
