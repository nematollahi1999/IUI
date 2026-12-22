<script lang="ts">
	import { Radio, RadioGroup } from '#registry/components/radio/index.ts';

	const plans = [
		{ value: 'free', label: 'Free' },
		{ value: 'std', label: 'Standard' },
		{ value: 'pro', label: 'Pro' }
	];
</script>

<div class="d-row" style="align-items:flex-start;gap:40px">
	<RadioGroup defaultValue="std" aria-label="Plan">
		{#each plans as plan (plan.value)}
			<label><Radio value={plan.value} />{plan.label}</label>
		{/each}
	</RadioGroup>
	<RadioGroup defaultValue="a" aria-label="Neutral" data-tone="neutral">
		<label><Radio value="a" />Neutral tone</label><label>
			<Radio value="b" disabled />Disabled
		</label>
	</RadioGroup>
</div>
