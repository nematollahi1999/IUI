<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Pipette } from '@lucide/svelte';
	import {
		ColorPicker,
		ColorPickerChannelInput,
		ColorPickerEyeDropper,
		ColorPickerSwatches,
		ColorPickerSwatchItem
	} from '#registry/components/color-picker/index.ts';

	const presets = [
		'#ef4444',
		'#f97316',
		'#eab308',
		'#22c55e',
		'#0ea5e9',
		'#6366f1',
		'#a855f7',
		'#ec4899'
	];
</script>

<ColorPicker aria-label="Label color" space="srgb" format="hex" defaultValue="#0ea5e9">
	<ColorPickerSwatches aria-label="Presets">
		{#each presets as preset (preset)}
			<ColorPickerSwatchItem value={preset} />
		{/each}
	</ColorPickerSwatches>
	<div data-slot="row">
		<ColorPickerChannelInput channel="red" />
		<ColorPickerChannelInput channel="green" />
		<ColorPickerChannelInput channel="blue" />
		<ColorPickerEyeDropper aria-label="Pick from screen">
			<Pipette aria-hidden="true" />
		</ColorPickerEyeDropper>
	</div>
</ColorPicker>
