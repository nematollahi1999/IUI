<script lang="ts">
  import { AlertDialogBackdrop, AlertDialogContent as Base } from "@ui-sdk/svelte/alert-dialog"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { children?: Snippet } = $props()
</script>

<AlertDialogBackdrop />
<Base {...rest}>
  {@render children?.()}
</Base>
