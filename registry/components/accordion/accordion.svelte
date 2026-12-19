<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import type { AccordionOptions, AccordionValueChangeReason } from '@ui-sdk/core/accordion';
	import type { ChangeDetails } from '@ui-sdk/core';
	import { cn } from 'tailwind-variants';
	import { AccordionRoot } from './accordion-parts';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'id'> &
		Omit<AccordionOptions<string>, 'value' | 'onValueChange'> & {
			id?: string;
			value?: string[];
			onValueChange?: (value: string[], details: ChangeDetails<AccordionValueChangeReason>) => void;
			class?: ClassValue;
			children?: Snippet;
		};

	let { value = $bindable(), class: className, children, ...rest }: Props = $props();
</script>

<AccordionRoot
	bind:value
	{...rest}
	class={cn('flex flex-col rounded-lg border border-border bg-surface px-4', className)}
>
	{@render children?.()}
</AccordionRoot>
