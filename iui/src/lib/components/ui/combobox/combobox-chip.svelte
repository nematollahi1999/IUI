<script lang="ts">
  import { ComboboxChip as Base, ComboboxChipRemove } from "@ui-sdk/svelte/combobox"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { removeLabel = "Remove", children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { removeLabel?: string; children?: Snippet } = $props()
</script>

<Base {...rest}>
  {@render children?.()}
  <ComboboxChipRemove aria-label={removeLabel}><Icon name="x" /></ComboboxChipRemove>
</Base>
