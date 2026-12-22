<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Popover,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverTitle,
		PopoverTrigger
	} from '#registry/components/popover/index.ts';
</script>

<Popover>
	<PopoverTrigger>Share</PopoverTrigger>
	<PopoverContent>
		<PopoverTitle>Share this document</PopoverTitle>
		<PopoverDescription>Anyone with the link can view it.</PopoverDescription>
		<PopoverClose>Done</PopoverClose>
	</PopoverContent>
</Popover>
