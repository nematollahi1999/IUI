<script lang="ts">
  import { Progress as Base, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@ui-sdk/svelte/progress"
  import type { ComponentProps } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { label, tone, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { label: string; tone?: "neutral" } = $props()
</script>

<Base data-tone={tone} {...rest}>
  <ProgressLabel>{label}</ProgressLabel>
  <ProgressValue />
  <ProgressTrack><ProgressIndicator /></ProgressTrack>
</Base>
