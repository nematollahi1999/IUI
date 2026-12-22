<script lang="ts">
	import {
		Meter as Base,
		MeterIndicator,
		MeterLabel,
		MeterTrack,
		MeterValue
	} from '@ui-sdk/svelte/meter';
	import type { ComponentProps } from 'svelte';

	// With a label it draws itself. Pass children to compose the parts yourself.
	let {
		label,
		tone,
		children: content,
		...rest
	}: ComponentProps<typeof Base> & {
		label?: string;
		tone?: 'neutral' | 'warning' | 'danger';
	} = $props();
</script>

<Base data-tone={tone} {...rest}>
	{#snippet children(state)}
		{#if content}
			{@render content(state)}
		{:else}
			<MeterLabel>{label}</MeterLabel>
			<MeterValue />
			<MeterTrack><MeterIndicator /></MeterTrack>
		{/if}
	{/snippet}
</Base>
