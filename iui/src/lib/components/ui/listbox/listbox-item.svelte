<script lang="ts">
  import { ListboxItem as Base, ListboxItemIndicator } from "@ui-sdk/svelte/listbox"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<Base {...rest}>
  {@render children?.()}
  <ListboxItemIndicator><Icon name="check" /></ListboxItemIndicator>
</Base>
