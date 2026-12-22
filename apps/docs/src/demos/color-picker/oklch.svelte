<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		ColorPicker,
		ColorPickerArea,
		ColorPickerAreaCanvas,
		ColorPickerAreaThumb,
		ColorPickerInput,
		ColorPickerSlider,
		ColorPickerSliderThumb,
		ColorPickerSwatch
	} from '#registry/components/color-picker/index.ts';
</script>

<ColorPicker aria-label="Accent" space="oklch" defaultValue="oklch(0.62 0.19 259)">
	<ColorPickerArea>
		<ColorPickerAreaCanvas />
		<ColorPickerAreaThumb />
	</ColorPickerArea>
	<ColorPickerSlider channel="hue">
		<ColorPickerSliderThumb />
	</ColorPickerSlider>
	<ColorPickerSlider channel="alpha">
		<ColorPickerSliderThumb />
	</ColorPickerSlider>
	<div data-slot="row">
		<ColorPickerSwatch />
		<ColorPickerInput aria-label="OKLCH" />
	</div>
</ColorPicker>
