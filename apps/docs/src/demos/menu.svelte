<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Menu, MenuContent, MenuItem, MenuTrigger } from '#registry/components/menu/index.ts';
</script>

<Menu>
	<MenuTrigger>Actions</MenuTrigger>
	<MenuContent>
		<MenuItem value="rename">Rename</MenuItem>
		<MenuItem value="duplicate">Duplicate</MenuItem>
	</MenuContent>
</Menu>
