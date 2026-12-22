<script lang="ts">
	import Icon from '../icon/icon.svelte';

	let { label = 'Loading' }: { label?: string } = $props();
</script>

<span role="status" aria-label={label}><Icon name="spinner" /></span>
