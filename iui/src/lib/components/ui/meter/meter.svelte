<script lang="ts">
  import { Meter as Base, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from "@ui-sdk/svelte/meter"
  import type { ComponentProps } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { label, tone, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { label: string; tone?: "neutral" | "warning" | "danger" } = $props()
</script>

<Base data-tone={tone} {...rest}>
  <MeterLabel>{label}</MeterLabel>
  <MeterValue />
  <MeterTrack><MeterIndicator /></MeterTrack>
</Base>
