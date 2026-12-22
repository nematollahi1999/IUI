<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		NumberInput,
		NumberInputGroup,
		NumberInputControl,
		NumberInputDecrement,
		NumberInputIncrement
	} from '#registry/components/number-input/index.ts';
</script>

<NumberInput defaultValue={1} min={0}>
	<NumberInputGroup>
		<NumberInputDecrement aria-label="Decrease" />
		<NumberInputControl aria-label="Quantity" />
		<NumberInputIncrement aria-label="Increase" />
	</NumberInputGroup>
</NumberInput>
