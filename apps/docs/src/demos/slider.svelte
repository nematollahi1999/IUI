<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Slider,
		SliderValue,
		SliderControl,
		SliderTrack,
		SliderIndicator,
		SliderThumb
	} from '#registry/components/slider/index.ts';
</script>

<Slider defaultValue={50}>
	<SliderValue />
	<SliderControl>
		<SliderTrack>
			<SliderIndicator />
			<SliderThumb aria-label="Volume" />
		</SliderTrack>
	</SliderControl>
</Slider>
