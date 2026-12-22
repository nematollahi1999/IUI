<script lang="ts">
  import { MenuRadioItem as Base, MenuItemIndicator } from "@ui-sdk/svelte/menu"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<Base {...rest}>
  <MenuItemIndicator />
  {@render children?.()}
</Base>
