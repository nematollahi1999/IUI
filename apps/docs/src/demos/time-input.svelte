<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { TimeInput } from '#registry/components/time-input/index.ts';
</script>

<Field>
	<FieldLabel>Meeting time</FieldLabel>
	<TimeInput defaultValue="09:30" />
</Field>
