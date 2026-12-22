<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Carousel,
		CarouselViewport,
		CarouselContent,
		CarouselItem,
		CarouselPrevious,
		CarouselNext
	} from '#registry/components/carousel/index.ts';
</script>

<Carousel aria-label="Featured">
	<CarouselViewport>
		<CarouselContent>
			<CarouselItem>First slide</CarouselItem>
			<CarouselItem>Second slide</CarouselItem>
		</CarouselContent>
	</CarouselViewport>
	<CarouselPrevious aria-label="Previous slide" />
	<CarouselNext aria-label="Next slide" />
</Carousel>
