<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { onDestroy } from 'svelte';
	import {
		Toast,
		ToastProgress,
		ToastRegion,
		ToastTitle,
		createToaster
	} from '#registry/components/toast/index.ts';

	const toast = createToaster();
	onDestroy(() => {
		toast.dismiss();
	});
</script>

<button onclick={() => toast('Changes saved')}>Save Changes</button>
<ToastRegion toaster={toast}>
	<Toast>
		<ToastTitle />
		<ToastProgress />
	</Toast>
</ToastRegion>
