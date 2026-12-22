<script lang="ts">
	import {
		Slider,
		SliderControl,
		SliderIndicator,
		SliderThumb,
		SliderTrack,
		SliderValue
	} from '#registry/components/slider/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
</script>

<div class="d-w d-stack" style="gap:16px">
	<Field>
		<Slider defaultValue={60}>
			<div class="d-between"><FieldLabel>Memory limit</FieldLabel><SliderValue /></div>
			<SliderControl><SliderTrack><SliderIndicator /><SliderThumb /></SliderTrack></SliderControl>
		</Slider>
	</Field>
	<Field>
		<Slider defaultValue={[20, 75]}>
			<div class="d-between"><FieldLabel>Alert range</FieldLabel><SliderValue /></div>
			<SliderControl>
				<SliderTrack>
					<SliderIndicator /><SliderThumb index={0} aria-label="Lowest" /><SliderThumb
						index={1}
						aria-label="Highest"
					/>
				</SliderTrack>
			</SliderControl>
		</Slider>
	</Field>
</div>
