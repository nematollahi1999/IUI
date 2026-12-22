<script lang="ts">
  import { Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem, CarouselNext, CarouselPrevious, CarouselViewport } from "$lib/components/ui/carousel"
  import { Icon } from "$lib/components/ui/icon"
</script>

<Carousel aria-label="Tips"><CarouselPrevious data-variant="outline" aria-label="Previous"><Icon name="chevron-left" mirror /></CarouselPrevious><CarouselViewport><CarouselContent>{#each ["Pin a server to keep it on top.", "Press / to run a command.", "Drag a panel edge to resize it."] as t (t)}<CarouselItem><div class="iui-surface d-tile">{t}</div></CarouselItem>{/each}</CarouselContent></CarouselViewport><CarouselNext data-variant="outline" aria-label="Next"><Icon name="chevron-right" mirror /></CarouselNext><CarouselIndicatorGroup aria-label="Slides">{#each [0, 1, 2] as i (i)}<CarouselIndicator index={i} />{/each}</CarouselIndicatorGroup></Carousel>
