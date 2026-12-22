<script lang="ts">
	import { Field, FieldControl, FieldLabel } from '#registry/components/field/index.ts';
</script>

<Field>
	<FieldLabel>Department</FieldLabel>
	<FieldControl name="department">
		{#snippet render({ props })}
			<select {...props}>
				<option value="design">Design</option>
				<option value="engineering">Engineering</option>
			</select>
		{/snippet}
	</FieldControl>
</Field>
