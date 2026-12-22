<script lang="ts">
  import { Button as Base } from "@ui-sdk/svelte/button"
  import type { ComponentProps, Snippet } from "svelte"
  import type { WithoutChildren } from "$lib/components/ui/types"
  import Icon from "$lib/components/ui/icon/icon.svelte"

  type Props = WithoutChildren<ComponentProps<typeof Base>> & {
    variant?: "neutral" | "primary" | "secondary" | "outline" | "ghost" | "danger"
    size?: "sm" | "md" | "lg"
    /** Shows the spinner and blocks presses. A Promise returned from onclick does this by itself. */
    loading?: boolean
    children?: Snippet
  }
  let { variant = "neutral", size = "md", loading = false, disabled, children, ...rest }: Props = $props()
</script>

<Base data-variant={variant} data-size={size} disabled={disabled || loading} {...rest} aria-busy={loading || undefined}>
  {#if loading}
    <Icon name="spinner" />
  {:else}
    <Icon name="spinner" class="iui-spin-pending" />
  {/if}
  {@render children?.()}
</Base>
