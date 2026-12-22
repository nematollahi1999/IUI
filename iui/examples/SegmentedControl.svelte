<script lang="ts">
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "$lib/components/ui/segmented-control"
</script>

<SegmentedControl defaultValue="week" aria-label="Range"><SegmentedControlIndicator />{#each [["day", "Day"], ["week", "Week"], ["month", "Month"], ["year", "Year"]] as [v, l] (v)}<SegmentedControlItem value={v}>{l}</SegmentedControlItem>{/each}</SegmentedControl>
