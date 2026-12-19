<script lang="ts">
	import {
		tooltip,
		type TooltipShortcutProps,
		type TooltipShortcutState
	} from '@ui-sdk/core/tooltip';
	import { tooltipShortcut } from '@ui-sdk/core/renderer';
	import { Part, usePart, type PartProps, type PrimitiveHandle } from '@ui-sdk/svelte/primitive';
	import { getContext } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<PartProps<'span', TooltipShortcutState>, 'class'> &
		TooltipShortcutProps & {
			class?: ClassValue;
		};

	let { shortcut, class: className, ...rest }: Props = $props();
	const owner = getContext<PrimitiveHandle<typeof tooltip>>(tooltip);
	if (!owner) {
		throw new Error('<TooltipShortcut> must be used inside <Tooltip>.');
	}
	owner.instance.use(tooltipShortcut);
	const part = usePart(owner, 'shortcut', () => ({ shortcut }));
</script>

{#snippet text(state: TooltipShortcutState)}{state.text}{/snippet}

<Part
	tag="span"
	{part}
	props={{
		...rest,
		class: cn('ms-2 text-[0.6875rem] text-muted-foreground', className),
		children: text
	}}
/>
