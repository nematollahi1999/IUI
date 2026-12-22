<script lang="ts">
  import { DialogBackdrop, DialogContent as Base, DialogClose } from "@ui-sdk/svelte/dialog"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { closeLabel = "Close", children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { closeLabel?: string; children?: Snippet } = $props()
</script>

<DialogBackdrop />
<Base {...rest}>
  {@render children?.()}
  <DialogClose aria-label={closeLabel} data-variant="ghost" data-size="sm" class="iui-dialog-x"><Icon name="x" /></DialogClose>
</Base>
