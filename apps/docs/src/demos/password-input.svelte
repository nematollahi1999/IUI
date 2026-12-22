<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		PasswordInput,
		PasswordInputControl,
		PasswordInputToggle
	} from '#registry/components/password-input/index.ts';
</script>

<PasswordInput name="password">
	<PasswordInputControl aria-label="Password" />
	<PasswordInputToggle aria-label="Show password" />
</PasswordInput>
