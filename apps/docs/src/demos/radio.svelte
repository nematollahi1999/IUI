<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { Radio, RadioGroup, RadioIndicator } from '#registry/components/radio/index.ts';
</script>

<Field>
	<FieldLabel>Shipping speed</FieldLabel>
	<RadioGroup defaultValue="standard">
		<label>
			<Radio value="standard">
				<RadioIndicator />
			</Radio>
			Standard
		</label>
		<label>
			<Radio value="express">
				<RadioIndicator />
			</Radio>
			Express
		</label>
	</RadioGroup>
</Field>
