<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Field,
		FieldDescription,
		FieldGroup,
		FieldLabel,
		FieldLegend,
		FieldSet
	} from '#registry/components/field/index.ts';
	import { Input } from '#registry/components/input/index.ts';
</script>

<FieldSet>
	<FieldLegend>Address</FieldLegend>
	<FieldDescription>We need your address to deliver your order.</FieldDescription>
	<FieldGroup>
		<Field name="street">
			<FieldLabel>Street address</FieldLabel>
			<Input autocomplete="street-address" />
		</Field>
		<div data-slot="grid">
			<Field name="city">
				<FieldLabel>City</FieldLabel>
				<Input autocomplete="address-level2" />
			</Field>
			<Field name="postal-code">
				<FieldLabel>Postal code</FieldLabel>
				<Input autocomplete="postal-code" />
			</Field>
		</div>
	</FieldGroup>
</FieldSet>
