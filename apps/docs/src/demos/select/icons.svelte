<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { TextAlignCenterIcon, TextAlignEndIcon, TextAlignStartIcon } from '@lucide/svelte';
	import { Field, FieldLabel } from '#registry/components/field/index.ts';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectItemIcon,
		SelectTrigger,
		SelectValue,
		SelectValueIcon
	} from '#registry/components/select/index.ts';
</script>

<Field>
	<FieldLabel>Text alignment</FieldLabel>
	<Select defaultValue="start">
		<SelectTrigger>
			<SelectValueIcon />
			<SelectValue />
		</SelectTrigger>
		<SelectContent>
			<SelectItem value="start">
				<SelectItemIcon mirror>
					<TextAlignStartIcon />
				</SelectItemIcon>
				Start
			</SelectItem>
			<SelectItem value="center">
				<SelectItemIcon>
					<TextAlignCenterIcon />
				</SelectItemIcon>
				Center
			</SelectItem>
			<SelectItem value="end">
				<SelectItemIcon mirror>
					<TextAlignEndIcon />
				</SelectItemIcon>
				End
			</SelectItem>
		</SelectContent>
	</Select>
</Field>
