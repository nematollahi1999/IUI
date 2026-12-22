<script lang="ts">
	import {
		Popover,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverTitle,
		PopoverTrigger
	} from '#registry/components/popover/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { Input } from '#registry/components/input/index.ts';
</script>

<Popover>
	<PopoverTrigger data-variant="outline">Rename</PopoverTrigger><PopoverContent align="start">
		<PopoverTitle>Rename server</PopoverTitle><PopoverDescription>
			The hostname stays the same.
		</PopoverDescription><Field><FieldLabel>Name</FieldLabel><Input defaultValue="web-01" /></Field>
		<div class="iui-dialog-actions">
			<PopoverClose data-variant="ghost" data-size="sm">Cancel</PopoverClose><PopoverClose
				data-variant="primary"
				data-size="sm"
			>
				Save
			</PopoverClose>
		</div>
	</PopoverContent>
</Popover>
