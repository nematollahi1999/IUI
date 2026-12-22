<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLAttributes } from "svelte/elements"

  let { class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { children?: Snippet } = $props()
</script>

<section class={["iui-surface iui-card", className]} {...rest}>{@render children?.()}</section>
