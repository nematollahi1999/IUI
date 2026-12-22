<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Button } from '#registry/components/button/index.ts';

	let saved = $state(false);
</script>

<Button onclick={() => (saved = true)}>{saved ? 'Saved' : 'Save'}</Button>
