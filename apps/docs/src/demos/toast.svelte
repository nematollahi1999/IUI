<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Button } from '#registry/components/button/index.ts';
	import {
		Toast,
		ToastDescription,
		ToastRegion,
		ToastTitle,
		toast
	} from '#registry/components/toast/index.ts';
</script>

<Button onclick={() => toast('Event created', { description: 'Friday at 10:00 AM' })}>
	Create Event
</Button>
<ToastRegion>
	<Toast>
		<ToastTitle />
		<ToastDescription />
	</Toast>
</ToastRegion>
