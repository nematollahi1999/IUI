<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { OTPInput, OTPInputGroup, OTPInputSlot } from '#registry/components/otp-input/index.ts';
</script>

<OTPInput maxLength={4} aria-label="Verification code">
	<OTPInputGroup>
		<OTPInputSlot index={0} />
		<OTPInputSlot index={1} />
		<OTPInputSlot index={2} />
		<OTPInputSlot index={3} />
	</OTPInputGroup>
</OTPInput>
