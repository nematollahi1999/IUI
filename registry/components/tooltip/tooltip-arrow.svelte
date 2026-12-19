<script lang="ts">
	import { tooltip, type TooltipArrowState } from '@ui-sdk/core/tooltip';
	import { tooltipArrow } from '@ui-sdk/core/renderer';
	import { Part, usePart, type PartProps, type PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<PartProps<'div', TooltipArrowState>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof tooltip>>(tooltip);
	if (!owner) {
		throw new Error('<TooltipArrow> must be used inside <Tooltip>.');
	}
	owner.instance.use(tooltipArrow);
	const arrow = usePart(owner, 'arrow');
</script>

{#if arrow.present}
	<Part
		tag="div"
		part={arrow}
		props={{ ...rest, class: cn('size-2.5 rotate-45 border border-border bg-surface', className) }}
	/>
{/if}
