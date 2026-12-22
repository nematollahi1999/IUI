<script lang="ts">
	import {
		PasswordInput,
		PasswordInputControl,
		PasswordInputToggle
	} from '@ui-sdk/svelte/password-input';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	// Props go to the input. value and visible can be bound.
	let {
		value = $bindable(),
		visible = $bindable(),
		toggleLabel = 'Show password',
		...rest
	}: ComponentProps<typeof PasswordInputControl> & {
		value?: string;
		visible?: boolean;
		toggleLabel?: string;
	} = $props();
</script>

<PasswordInput bind:value bind:visible>
	<PasswordInputControl {...rest} />
	<PasswordInputToggle aria-label={toggleLabel}>
		{#snippet children(state)}<Icon name={state.visible ? 'eye-off' : 'eye'} />{/snippet}
	</PasswordInputToggle>
</PasswordInput>
