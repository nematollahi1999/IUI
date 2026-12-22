<script lang="ts">
  import { MenuCheckboxItem as Base, MenuItemIndicator } from "@ui-sdk/svelte/menu"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<Base {...rest}>
  <MenuItemIndicator><Icon name="check" /></MenuItemIndicator>
  {@render children?.()}
</Base>
