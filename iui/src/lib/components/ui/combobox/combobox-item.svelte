<script lang="ts">
  import { ComboboxItem as Base, ComboboxItemIndicator } from "@ui-sdk/svelte/combobox"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<Base {...rest}>
  {@render children?.()}
  <ComboboxItemIndicator><Icon name="check" /></ComboboxItemIndicator>
</Base>
