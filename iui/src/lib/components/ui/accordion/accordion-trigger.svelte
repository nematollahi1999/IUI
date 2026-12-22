<script lang="ts">
  import { AccordionTrigger as Base, AccordionHeader } from "@ui-sdk/svelte/accordion"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<AccordionHeader>
  <Base {...rest}>
    {@render children?.()}
    <Icon name="chevron-down" />
  </Base>
</AccordionHeader>
