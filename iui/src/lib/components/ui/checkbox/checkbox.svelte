<script lang="ts">
  import { Checkbox as Base, CheckboxIndicator } from "@ui-sdk/svelte/checkbox"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { tone, children, ...rest }: WithoutChildren<ComponentProps<typeof Base>> & { tone?: "neutral"; children?: Snippet } = $props()
</script>

<Base data-tone={tone} {...rest}>
  <CheckboxIndicator>
    <Icon name="check" data-show="on" />
    <Icon name="minus" data-show="mixed" />
  </CheckboxIndicator>
</Base>
