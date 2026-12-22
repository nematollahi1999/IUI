<script lang="ts">
	import {
		Dialog,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogTitle,
		DialogTrigger
	} from '#registry/components/dialog/index.ts';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import { Input } from '#registry/components/input/index.ts';
</script>

<Dialog>
	<DialogTrigger data-variant="primary">Add server</DialogTrigger><DialogContent>
		<div>
			<DialogTitle>Add server</DialogTitle><DialogDescription>
				It starts receiving traffic in about a minute.
			</DialogDescription>
		</div>
		<div class="iui-inset">
			<div class="d-between"><span>Region</span><span>Frankfurt</span></div>
			<div class="d-between"><span>Price</span><span>$12.00 per month</span></div>
		</div>
		<Field><FieldLabel>Server name</FieldLabel><Input placeholder="web-03" /></Field>
		<div class="iui-dialog-actions">
			<DialogClose data-variant="outline">Cancel</DialogClose><DialogClose data-variant="primary">
				Add server
			</DialogClose>
		</div>
	</DialogContent>
</Dialog>
