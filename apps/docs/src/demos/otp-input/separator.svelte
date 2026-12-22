<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { MinusIcon } from '@lucide/svelte';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import {
		OTPInput,
		OTPInputGroup,
		OTPInputSeparator,
		OTPInputSlot
	} from '#registry/components/otp-input/index.ts';
</script>

<Field>
	<FieldLabel>Verification code</FieldLabel>
	<OTPInput maxLength={6}>
		<OTPInputGroup>
			<OTPInputSlot index={0} />
			<OTPInputSlot index={1} />
			<OTPInputSlot index={2} />
		</OTPInputGroup>
		<OTPInputSeparator>
			<MinusIcon aria-hidden="true" />
		</OTPInputSeparator>
		<OTPInputGroup>
			<OTPInputSlot index={3} />
			<OTPInputSlot index={4} />
			<OTPInputSlot index={5} />
		</OTPInputGroup>
	</OTPInput>
</Field>
