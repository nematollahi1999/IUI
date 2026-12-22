<script lang="ts">
  import { NumberInput, NumberInputControl, NumberInputDecrement, NumberInputGroup, NumberInputIncrement } from "@ui-sdk/svelte/number-input"
  import type { ComponentProps } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  let { ...rest }: WithoutChildren<ComponentProps<typeof NumberInput>> = $props()
</script>

<NumberInput {...rest}>
  <NumberInputGroup>
    <NumberInputDecrement aria-label="Decrease"><Icon name="minus" /></NumberInputDecrement>
    <NumberInputControl />
    <NumberInputIncrement aria-label="Increase"><Icon name="plus" /></NumberInputIncrement>
  </NumberInputGroup>
</NumberInput>
