<script lang="ts">
  import { ScrollArea as Base, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "@ui-sdk/svelte/scroll-area"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { label, children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { label: string; children?: Snippet } = $props()
</script>

<Base {...rest}>
  <ScrollAreaViewport role="region" aria-label={label}>
    <ScrollAreaContent>{@render children?.()}</ScrollAreaContent>
  </ScrollAreaViewport>
  <ScrollAreaScrollbar><ScrollAreaThumb /></ScrollAreaScrollbar>
</Base>
