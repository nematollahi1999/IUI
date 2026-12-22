<script lang="ts">
	import { AccordionHeader, AccordionTrigger as Base } from '@ui-sdk/svelte/accordion';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	// Comes with its AccordionHeader. Use AccordionTriggerPrimitive to set the header yourself.
	let { children: content, ...rest }: ComponentProps<typeof Base> = $props();
</script>

<AccordionHeader>
	<Base {...rest}>
		{#snippet children(state)}
			{@render content?.(state)}
			<Icon name="chevron-down" />
		{/snippet}
	</Base>
</AccordionHeader>
