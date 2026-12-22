<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Dialog,
		DialogBackdrop,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle,
		DialogTrigger
	} from '#registry/components/dialog/index.ts';
</script>

<Dialog>
	<DialogTrigger>Open</DialogTrigger>
	<DialogBackdrop />
	<DialogContent>
		<DialogTitle>Project details</DialogTitle>
		<DialogDescription>Review the details before continuing.</DialogDescription>
		<DialogClose>Close</DialogClose>
	</DialogContent>
</Dialog>
