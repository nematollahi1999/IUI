<script lang="ts">
  import type { SVGAttributes } from "svelte/elements"
  import { icons, type IconName } from "./icons"

  let { name, mirror = false, class: className = "", ...rest }: { name: IconName; mirror?: boolean; class?: string } & SVGAttributes<SVGSVGElement> = $props()
</script>

<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-mirror={mirror ? "" : undefined} class={["iui-icon", className]} {...rest}>
  {@html icons[name]}
</svg>
