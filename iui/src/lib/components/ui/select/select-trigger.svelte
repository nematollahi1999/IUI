<script lang="ts">
  import { SelectTrigger as Base, SelectValue } from "@ui-sdk/svelte/select"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<Base {...rest}>
  {#if children}{@render children()}{:else}<SelectValue />{/if}
  <Icon name="chevron-down" />
</Base>
