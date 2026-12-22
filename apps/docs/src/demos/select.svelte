<script lang="ts">
	import {
		Select,
		SelectTrigger,
		SelectContent,
		SelectItem
	} from '#registry/components/select/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';

	const regions = [
		{ value: 'fra', label: 'Frankfurt' },
		{ value: 'hel', label: 'Helsinki' },
		{ value: 'thr', label: 'Tehran' },
		{ value: 'dxb', label: 'Dubai' }
	];
</script>

<div class="d-w">
	<Field>
		<FieldLabel>Region</FieldLabel>
		<Select defaultValue="fra">
			<SelectTrigger />
			<SelectContent>
				{#each regions as r (r.value)}<SelectItem value={r.value} label={r.label}>
						{r.label}
					</SelectItem>{/each}
			</SelectContent>
		</Select>
	</Field>
</div>
