<script lang="ts">
  import { AlertDialog, AlertDialogClose, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger } from "$lib/components/ui/alert-dialog"
</script>

<AlertDialog defaultOpen><AlertDialogTrigger data-variant="danger">Terminate</AlertDialogTrigger><AlertDialogContent><div><AlertDialogTitle>Terminate web-01?</AlertDialogTitle><AlertDialogDescription>The server and its local disk are deleted. Backups stay for 30 days.</AlertDialogDescription></div><div class="iui-dialog-actions"><AlertDialogClose data-variant="outline">Keep server</AlertDialogClose><AlertDialogClose data-variant="danger" value="confirm">Terminate</AlertDialogClose></div></AlertDialogContent></AlertDialog>
