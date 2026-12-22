<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Accordion,
		AccordionHeader,
		AccordionItem,
		AccordionPanel,
		AccordionTrigger
	} from '#registry/components/accordion/index.ts';
</script>

<Accordion>
	<AccordionItem value="shipping">
		<AccordionHeader>
			<AccordionTrigger>Shipping</AccordionTrigger>
		</AccordionHeader>
		<AccordionPanel>Orders arrive in five to seven days.</AccordionPanel>
	</AccordionItem>
</Accordion>
