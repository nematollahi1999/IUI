<script lang="ts">
	import {
		Toast,
		ToastAction,
		ToastClose,
		ToastDescription,
		ToastRegion,
		ToastTitle,
		toast
	} from '@ui-sdk/svelte/toast';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	// Put it once in your layout and add messages with toast.add().
	let {
		toaster = toast,
		dismissLabel = 'Dismiss',
		...rest
	}: Partial<Omit<ComponentProps<typeof ToastRegion>, 'children' | 'toaster'>> & {
		toaster?: typeof toast;
		dismissLabel?: string;
	} = $props();
</script>

<ToastRegion {toaster} {...rest}>
	<Toast>
		<Icon name="success" data-show="success" />
		<Icon name="info" data-show="info" />
		<Icon name="warning" data-show="warning" />
		<Icon name="error" data-show="error" />
		<Icon name="spinner" data-show="loading" />
		<ToastTitle />
		<ToastAction data-variant="secondary" />
		<ToastClose aria-label={dismissLabel}><Icon name="x" /></ToastClose>
		<ToastDescription />
	</Toast>
</ToastRegion>
