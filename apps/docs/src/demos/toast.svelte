<script lang="ts">
	import { Toaster, toast } from '#registry/components/toast/index.ts';
	import { Button } from '#registry/components/button/index.ts';
</script>

<div class="d-row">
	<Button
		variant="outline"
		onclick={() => {
			toast.success('Server added');
		}}
	>
		Success
	</Button><Button
		variant="outline"
		onclick={() => {
			toast.error('Deploy failed', { description: 'Port 3000 is already in use.' });
		}}
	>
		Error
	</Button><Button
		variant="outline"
		onclick={() => {
			toast('Server renamed', { action: { label: 'Undo', onAction: () => {} } });
		}}
	>
		With action
	</Button>
</div>
<Toaster />
