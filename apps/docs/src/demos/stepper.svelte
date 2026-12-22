<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Stepper,
		StepperDescription,
		StepperIndicator,
		StepperItem,
		StepperList,
		StepperNext,
		StepperPanel,
		StepperPrevious,
		StepperSeparator,
		StepperTitle,
		StepperTrigger
	} from '#registry/components/stepper/index.ts';
</script>

<Stepper aria-label="Checkout">
	<StepperList>
		<StepperItem value="address">
			<StepperTrigger>
				<StepperIndicator />
				<StepperTitle>Address</StepperTitle>
			</StepperTrigger>
			<StepperDescription>Where it ships</StepperDescription>
			<StepperSeparator />
		</StepperItem>
		<StepperItem value="payment">
			<StepperTrigger>
				<StepperIndicator />
				<StepperTitle>Payment</StepperTitle>
			</StepperTrigger>
		</StepperItem>
	</StepperList>
	<StepperPanel value="address">Enter the shipping address.</StepperPanel>
	<StepperPanel value="payment">Add a card.</StepperPanel>
	<StepperPrevious>Back</StepperPrevious>
	<StepperNext>Next</StepperNext>
</Stepper>
