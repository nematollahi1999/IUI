<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		ColorPicker,
		ColorPickerArea,
		ColorPickerAreaThumb,
		ColorPickerInput,
		ColorPickerSlider,
		ColorPickerSliderThumb
	} from '#registry/components/color-picker/index.ts';
</script>

<ColorPicker aria-label="Brand color" defaultValue="#0ea5e9">
	<ColorPickerArea>
		<ColorPickerAreaThumb />
	</ColorPickerArea>
	<ColorPickerSlider channel="hue">
		<ColorPickerSliderThumb />
	</ColorPickerSlider>
	<ColorPickerInput aria-label="Hex" />
</ColorPicker>
