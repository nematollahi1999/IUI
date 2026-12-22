<script lang="ts">
  import { CollapsibleTrigger as Base } from "@ui-sdk/svelte/collapsible"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<Base {...rest}>
  {@render children?.()}
  <Icon name="chevron-down" />
</Base>
