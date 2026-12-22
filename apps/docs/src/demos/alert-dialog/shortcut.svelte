<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		AlertDialog,
		AlertDialogBackdrop,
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
	<AlertDialogBackdrop />
	<AlertDialogContent>
		<div data-slot="stack">
			<AlertDialogTitle>Clear your history?</AlertDialogTitle>
			<AlertDialogDescription>
				Recent searches and visited pages are removed from this device.
			</AlertDialogDescription>
		</div>
		<div data-slot="row">
			<AlertDialogClose>Cancel</AlertDialogClose>
			<AlertDialogClose data-variant="solid" value="confirm">Clear</AlertDialogClose>
		</div>
	</AlertDialogContent>
</AlertDialog>
