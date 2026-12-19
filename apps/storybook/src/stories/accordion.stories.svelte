<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '#registry/components/accordion/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Accordion',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Accordion built on the UI SDK accordion primitive. Each heading is a button that opens its panel, with single or multiple open items.'
				}
			}
		}
	});

	const items = [
		{
			value: 'shipping',
			label: 'What are your shipping options?',
			content: 'Standard shipping takes five to seven days. Express takes two to three days.'
		},
		{
			value: 'returns',
			label: 'What is your return policy?',
			content: 'Return any unused item within thirty days for a full refund.'
		},
		{
			value: 'support',
			label: 'How can I reach support?',
			content: 'Write to us by email or chat. We answer within one business day.'
		}
	];
</script>

{#snippet chevron()}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
		<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
{/snippet}

<Story name="Playground" asChild>
	<div class="w-full max-w-lg">
		<Accordion defaultValue={['shipping']}>
			{#each items as item (item.value)}
				<AccordionItem value={item.value}>
					<AccordionHeader>
						<AccordionTrigger>
							{item.label}
							{@render chevron()}
						</AccordionTrigger>
					</AccordionHeader>
					<AccordionPanel>{item.content}</AccordionPanel>
				</AccordionItem>
			{/each}
		</Accordion>
	</div>
</Story>

<Story name="Multiple" asChild>
	<div class="w-full max-w-lg">
		<Accordion multiple defaultValue={['shipping', 'returns']}>
			{#each items as item (item.value)}
				<AccordionItem value={item.value}>
					<AccordionHeader>
						<AccordionTrigger>
							{item.label}
							{@render chevron()}
						</AccordionTrigger>
					</AccordionHeader>
					<AccordionPanel>{item.content}</AccordionPanel>
				</AccordionItem>
			{/each}
		</Accordion>
	</div>
</Story>
