<script lang="ts">
	import {
		Progress as Base,
		ProgressIndicator,
		ProgressLabel,
		ProgressTrack,
		ProgressValue
	} from '@ui-sdk/svelte/progress';
	import type { ComponentProps } from 'svelte';

	// With a label it draws itself. Pass children to compose the parts yourself.
	let {
		label,
		tone,
		children: content,
		...rest
	}: ComponentProps<typeof Base> & { label?: string; tone?: 'neutral' } = $props();
</script>

<Base data-tone={tone} {...rest}>
	{#snippet children(state)}
		{#if content}
			{@render content(state)}
		{:else}
			<ProgressLabel>{label}</ProgressLabel>
			<ProgressValue />
			<ProgressTrack><ProgressIndicator /></ProgressTrack>
		{/if}
	{/snippet}
</Base>
