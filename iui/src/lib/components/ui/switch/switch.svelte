<script lang="ts">
  import { Switch as Base, SwitchThumb } from "@ui-sdk/svelte/switch"
  import type { ComponentProps } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { tone, checked = $bindable(), ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { tone?: "neutral" } = $props()
</script>

<Base data-tone={tone} bind:checked {...rest}><SwitchThumb /></Base>
