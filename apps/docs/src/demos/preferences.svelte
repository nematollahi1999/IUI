<script lang="ts">
	import { Preferences } from '#registry/components/preferences/index.ts';
	import { Button } from '#registry/components/button/index.ts';
	import { view } from './preferences.ts';
</script>

<Preferences preferences={[view]}>
	<Button onclick={() => view.set('list')}>List</Button>
	<Button onclick={() => view.set('grid')}>Grid</Button>
</Preferences>
