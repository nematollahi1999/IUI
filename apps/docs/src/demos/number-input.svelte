<script lang="ts">
	import { NumberStepper } from '#registry/components/number-input/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
</script>

<Field><FieldLabel>Replicas</FieldLabel><NumberStepper defaultValue={3} min={1} max={12} /></Field>
