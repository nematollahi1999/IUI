<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectLabel,
		SelectTrigger,
		SelectValue
	} from '#registry/components/select/index.ts';
</script>

<Select placeholder="Select a role">
	<SelectLabel>Role</SelectLabel>
	<SelectTrigger>
		<SelectValue />
	</SelectTrigger>
	<SelectContent>
		<SelectItem value="viewer">Viewer</SelectItem>
		<SelectItem value="editor">Editor</SelectItem>
	</SelectContent>
</Select>
