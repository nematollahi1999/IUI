<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Listbox,
		ListboxItem,
		ListboxItemIndicator
	} from '#registry/components/listbox/index.ts';
</script>

<Listbox aria-label="Toppings" defaultValue="basil">
	<ListboxItem value="basil">
		Basil
		<ListboxItemIndicator />
	</ListboxItem>
	<ListboxItem value="olive">
		Olive
		<ListboxItemIndicator />
	</ListboxItem>
</Listbox>
