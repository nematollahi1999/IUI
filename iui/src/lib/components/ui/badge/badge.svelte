<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLAttributes } from "svelte/elements"

  type Props = HTMLAttributes<HTMLSpanElement> & {
    variant?: "default" | "outline" | "neutral" | "success" | "danger" | "info" | "warning"
    iconOnly?: boolean
    children?: Snippet
  }
  let { variant = "default", iconOnly = false, class: className, children, ...rest }: Props = $props()
</script>

<span class={["iui-badge", className]} data-variant={variant} data-icon-only={iconOnly ? "" : undefined} {...rest}>{@render children?.()}</span>
