<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { StarIcon } from '@lucide/svelte';
	import { Toggle, ToggleIcon } from '#registry/components/toggle/index.ts';
</script>

<Toggle aria-label="Star">
	<ToggleIcon>
		<StarIcon />
	</ToggleIcon>
</Toggle>
