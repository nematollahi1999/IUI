<script lang="ts">
  import { OTPInput, OTPInputGroup, OTPInputSlot, OTPInputSeparator } from "$lib/components/ui/otp-input"
  import { Icon } from "$lib/components/ui/icon"
  import { Field, FieldLabel } from "$lib/components/ui/field"
</script>

<Field><FieldLabel>Verification code</FieldLabel>
  <OTPInput maxLength={6} defaultValue="482">
    <OTPInputGroup>{#each [0, 1, 2] as i (i)}<OTPInputSlot index={i} />{/each}</OTPInputGroup>
    <OTPInputSeparator><Icon name="minus" /></OTPInputSeparator>
    <OTPInputGroup>{#each [3, 4, 5] as i (i)}<OTPInputSlot index={i} />{/each}</OTPInputGroup>
  </OTPInput>
</Field>
