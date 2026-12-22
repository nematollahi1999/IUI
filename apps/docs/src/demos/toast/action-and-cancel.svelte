<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { onDestroy } from 'svelte';
	import {
		Toast,
		ToastAction,
		ToastClose,
		ToastRegion,
		ToastTitle,
		createToaster
	} from '#registry/components/toast/index.ts';
	import { useLog } from '../log';

	const log = useLog();
	const toast = createToaster();
	onDestroy(() => {
		toast.dismiss();
	});
</script>

<button
	onclick={() =>
		toast('Message archived', {
			action: { label: 'Undo', onAction: () => log('Message restored') },
			cancel: { label: 'Dismiss', onCancel: () => log('Kept archived') },
			onDismiss: ({ reason }) => log(`Closed (${reason})`)
		})}
>
	Archive Message
</button>
<ToastRegion toaster={toast}>
	{#snippet children(item)}
		<Toast>
			<ToastTitle />
			{#if item.cancel}
				<ToastClose action={item.cancel.onCancel}>{item.cancel.label}</ToastClose>
			{/if}
			<ToastAction data-variant="primary" />
		</Toast>
	{/snippet}
</ToastRegion>
