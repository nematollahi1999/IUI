<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {} from '@lucide/svelte';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import {
		Select,
		SelectContent,
		SelectGroup,
		SelectGroupLabel,
		SelectItem,
		SelectSeparator,
		SelectTrigger,
		SelectValue,
		type ListData
	} from '#registry/components/select/index.ts';

	const plans = [
		{ value: 'free', label: 'Free' },
		{ value: 'pro', label: 'Pro' },
		{ value: 'team', label: 'Team' }
	];

	const sales = [
		{ value: 'enterprise', label: 'Enterprise' },
		{ value: 'education', label: 'Education', disabled: true }
	];

	const items: ListData = [
		...plans,
		{ type: 'separator' },
		{ type: 'group', label: 'Contact sales', items: sales }
	];
</script>

<Field>
	<FieldLabel>Plan</FieldLabel>
	<Select {items} defaultValue="pro">
		<SelectTrigger>
			<SelectValue />
		</SelectTrigger>
		<SelectContent>
			{#each plans as plan (plan.value)}
				<SelectItem value={plan.value}>
					{plan.label}
				</SelectItem>
			{/each}
			<SelectSeparator />
			<SelectGroup>
				<SelectGroupLabel>Contact sales</SelectGroupLabel>
				{#each sales as plan (plan.value)}
					<SelectItem value={plan.value} disabled={plan.disabled}>
						{plan.label}
					</SelectItem>
				{/each}
			</SelectGroup>
		</SelectContent>
	</Select>
</Field>
