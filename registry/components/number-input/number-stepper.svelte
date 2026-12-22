<script lang="ts">
	import {
		NumberInput,
		NumberInputControl,
		NumberInputDecrement,
		NumberInputGroup,
		NumberInputIncrement
	} from '@ui-sdk/svelte/number-input';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let {
		value = $bindable(),
		decreaseLabel = 'Decrease',
		increaseLabel = 'Increase',
		...rest
	}: Omit<ComponentProps<typeof NumberInput>, 'children' | 'value'> & {
		value?: number | null;
		decreaseLabel?: string;
		increaseLabel?: string;
	} = $props();
</script>

<NumberInput bind:value {...rest}>
	<NumberInputGroup>
		<NumberInputDecrement aria-label={decreaseLabel}><Icon name="minus" /></NumberInputDecrement>
		<NumberInputControl />
		<NumberInputIncrement aria-label={increaseLabel}><Icon name="plus" /></NumberInputIncrement>
	</NumberInputGroup>
</NumberInput>
