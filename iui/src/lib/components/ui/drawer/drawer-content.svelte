<script lang="ts">
  import { DrawerBackdrop, DrawerContent as Base } from "@ui-sdk/svelte/drawer"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<DrawerBackdrop />
<Base {...rest}>
  <div class="iui-grip" aria-hidden="true"></div>
  {@render children?.()}
</Base>
