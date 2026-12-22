<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { CheckIcon } from '@lucide/svelte';
	import {
		Checkbox,
		CheckboxGroup,
		CheckboxIndicator
	} from '#registry/components/checkbox/index.ts';

	const toppings = [
		{ value: 'cheese', label: 'Cheese' },
		{ value: 'mushrooms', label: 'Mushrooms' },
		{ value: 'olives', label: 'Olives' },
		{ value: 'peppers', label: 'Peppers' }
	];
</script>

<div data-slot="stack">
	<h3 id="basic-toppings">Toppings</h3>
	<CheckboxGroup aria-labelledby="basic-toppings" defaultValue={['cheese']}>
		{#each toppings as topping (topping.value)}
			<label data-slot="label">
				<Checkbox value={topping.value}>
					<CheckboxIndicator>
						<CheckIcon aria-hidden="true" />
					</CheckboxIndicator>
				</Checkbox>
				{topping.label}
			</label>
		{/each}
	</CheckboxGroup>
</div>
