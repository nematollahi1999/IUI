<script lang="ts">
  import { NumberStepper } from "$lib/components/ui/number-input"
  import { Field, FieldLabel } from "$lib/components/ui/field"
</script>

<Field><FieldLabel>Replicas</FieldLabel><NumberStepper defaultValue={3} min={1} max={12} /></Field>
