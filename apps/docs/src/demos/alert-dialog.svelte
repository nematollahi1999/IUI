<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		AlertDialog,
		AlertDialogClose,
		AlertDialogContent,
		AlertDialogDescription,
		AlertDialogTitle,
		AlertDialogTrigger
	} from '#registry/components/alert-dialog/index.ts';
</script>

<AlertDialog>
	<AlertDialogTrigger>Delete Project</AlertDialogTrigger>
	<AlertDialogContent>
		<AlertDialogTitle>Delete this project?</AlertDialogTitle>
		<AlertDialogDescription>
			The project and its files will be deleted for everyone.
		</AlertDialogDescription>
		<AlertDialogClose>Cancel</AlertDialogClose>
		<AlertDialogClose value="confirm">Delete</AlertDialogClose>
	</AlertDialogContent>
</AlertDialog>
