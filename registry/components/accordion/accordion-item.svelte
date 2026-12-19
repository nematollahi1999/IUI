<script lang="ts">
	import type { PartProps } from '@ui-sdk/svelte/primitive';
	import type { AccordionItemProps, AccordionItemState } from '@ui-sdk/core/accordion';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { AccordionItemPart } from './accordion-parts';

	type Props = Omit<PartProps<'div', AccordionItemState>, 'class'> &
		AccordionItemProps<string> & {
			class?: ClassValue;
		};

	let { class: className, ...rest }: Props = $props();
</script>

<AccordionItemPart {...rest} class={cn('border-b border-border last:border-b-0', className)} />
