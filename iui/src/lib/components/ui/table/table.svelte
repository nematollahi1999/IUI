<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLTableAttributes } from "svelte/elements"

  let { class: className, children, ...rest }: HTMLTableAttributes & { children?: Snippet } = $props()
</script>

<div class="iui-surface iui-table-wrap"><table class={["iui-table", className]} {...rest}>{@render children?.()}</table></div>
