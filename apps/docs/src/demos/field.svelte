<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Field,
		FieldDescription,
		FieldError,
		FieldLabel
	} from '#registry/components/field/index.ts';
	import { Input } from '#registry/components/input/index.ts';
</script>

<Field name="username">
	<FieldLabel>Username</FieldLabel>
	<Input autocomplete="username" required />
	<FieldDescription>This is your public name.</FieldDescription>
	<FieldError />
</Field>
