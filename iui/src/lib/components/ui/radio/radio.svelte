<script lang="ts">
  import { Radio as Base, RadioIndicator } from "@ui-sdk/svelte/radio"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"

  let { tone, children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { tone?: "neutral"; children?: Snippet } = $props()
</script>

<Base data-tone={tone} {...rest}><RadioIndicator /></Base>
