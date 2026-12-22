<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		AlertDialog,
		AlertDialogClose,
		AlertDialogContent,
		AlertDialogDescription,
		AlertDialogShortcut,
		AlertDialogTitle,
		AlertDialogTrigger
	} from '#registry/components/alert-dialog/index.ts';
</script>

<AlertDialog>
	<AlertDialogTrigger shortcut="mod+shift+h">
		Clear History
		<AlertDialogShortcut />
	</AlertDialogTrigger>
	<AlertDialogContent>
		<div data-slot="stack">
			<AlertDialogTitle>Clear your history?</AlertDialogTitle>
			<AlertDialogDescription>
				Recent searches and visited pages are removed from this device.
			</AlertDialogDescription>
		</div>
		<div data-slot="row">
			<AlertDialogClose data-variant="outline">Cancel</AlertDialogClose>
			<AlertDialogClose data-variant="primary" value="confirm">Clear</AlertDialogClose>
		</div>
	</AlertDialogContent>
</AlertDialog>
