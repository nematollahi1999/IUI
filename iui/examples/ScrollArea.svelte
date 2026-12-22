<script lang="ts">
  import { ScrollArea } from "$lib/components/ui/scroll-area"
</script>

<ScrollArea label="Releases" style="width:16rem;height:10rem">{#each Array.from({ length: 24 }, (_, i) => `v1.4.${24 - i}`) as v (v)}<div style="height:26px">{v}</div>{/each}</ScrollArea>
