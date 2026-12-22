<script lang="ts">
	import {
		Accordion,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '#registry/components/accordion/index.ts';

	const items = [
		{
			v: 'a',
			q: 'How are backups stored?',
			a: 'Each backup is encrypted and kept in a second region for 30 days.'
		},
		{
			v: 'b',
			q: 'Can I change regions later?',
			a: 'Yes. Moving takes a few minutes and keeps your IP address.'
		},
		{ v: 'c', q: 'What happens when I downgrade?', a: 'The new plan starts at the next renewal.' }
	];
</script>

<div class="d-w">
	<Accordion defaultValue={['a']}>
		{#each items as i (i.v)}<AccordionItem value={i.v}>
				<AccordionTrigger>{i.q}</AccordionTrigger><AccordionPanel><p>{i.a}</p></AccordionPanel>
			</AccordionItem>{/each}
	</Accordion>
</div>
