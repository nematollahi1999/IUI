<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		Command,
		CommandEmpty,
		CommandInput,
		CommandItem,
		CommandList
	} from '#registry/components/command/index.ts';
</script>

<Command>
	<CommandInput aria-label="Search commands" />
	<CommandEmpty>No commands found.</CommandEmpty>
	<CommandList>
		<CommandItem value="new-file">New file</CommandItem>
		<CommandItem value="new-folder">New folder</CommandItem>
	</CommandList>
</Command>
