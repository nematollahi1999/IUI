<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { Input } from '#registry/components/input/index.ts';
	import {
		Popover,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverShortcut,
		PopoverTitle,
		PopoverTrigger
	} from '#registry/components/popover/index.ts';
</script>

<Popover>
	<PopoverTrigger shortcut="mod+i">
		Invite
		<PopoverShortcut />
	</PopoverTrigger>
	<PopoverContent>
		<PopoverTitle>Invite people</PopoverTitle>
		<PopoverDescription>They'll get an email with a link to join.</PopoverDescription>
		<Field>
			<FieldLabel>Email</FieldLabel>
			<Input type="email" placeholder="wren@example.com" />
		</Field>
		<div data-slot="row">
			<PopoverClose>Cancel</PopoverClose>
			<PopoverClose data-variant="primary">Send Invite</PopoverClose>
		</div>
	</PopoverContent>
</Popover>
