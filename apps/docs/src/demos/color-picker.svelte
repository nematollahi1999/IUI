<script lang="ts">
	import {
		ColorPicker,
		ColorPickerArea,
		ColorPickerAreaThumb,
		ColorPickerInput,
		ColorPickerSlider,
		ColorPickerSliderThumb,
		ColorPickerSwatch,
		ColorPickerSwatches,
		ColorPickerSwatchItem
	} from '#registry/components/color-picker/index.ts';
</script>

<ColorPicker defaultValue="#2baa89" aria-label="Brand color">
	<ColorPickerArea><ColorPickerAreaThumb /></ColorPickerArea>
	<div class="iui-color-row">
		<div class="iui-color-sliders">
			<ColorPickerSlider channel="hue">
				<ColorPickerSliderThumb />
			</ColorPickerSlider><ColorPickerSlider channel="alpha">
				<ColorPickerSliderThumb />
			</ColorPickerSlider>
		</div>
		<ColorPickerSwatch />
	</div>
	<ColorPickerInput aria-label="Color" />
	<ColorPickerSwatches aria-label="Presets">
		{#each ['#2BAA89', '#2082D7', '#DD4141', '#FFB800', '#131415', '#5B6068', '#B7D7F3', '#F9BDBD'] as c (c)}<ColorPickerSwatchItem
				value={c}
			/>{/each}
	</ColorPickerSwatches>
</ColorPicker>
