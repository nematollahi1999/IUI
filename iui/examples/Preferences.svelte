<script lang="ts">
  import { Preferences, usePreference } from "$lib/components/ui/preferences"
  import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "$lib/components/ui/segmented-control"
  import { Button } from "$lib/components/ui/button"

  import { createPreference } from "@ui-sdk/core"
  const density = createPreference({ values: ["comfortable", "compact"], defaultValue: "comfortable", attribute: "data-density" })
  const state = usePreference(density)
</script>

<Preferences preferences={[density]}><div class="d-stack" style="gap:12px"><SegmentedControl aria-label="Density" value={state.current.value} onValueChange={(v: string | null) => v && density.set(v as "comfortable" | "compact")}><SegmentedControlIndicator /><SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem><SegmentedControlItem value="compact">Compact</SegmentedControlItem></SegmentedControl><div class="d-row"><Button variant="primary">Deploy</Button><Button variant="outline">Open logs</Button></div></div></Preferences>
