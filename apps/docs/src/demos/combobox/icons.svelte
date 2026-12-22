<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import {
		ArrowRightIcon,
		ChevronDownIcon,
		CircleIcon,
		CircleCheckIcon,
		CircleXIcon
	} from '@lucide/svelte';
	import {
		Combobox,
		ComboboxContent,
		ComboboxEmpty,
		ComboboxInput,
		ComboboxItem,
		ComboboxItemIcon,
		ComboboxItemText,
		ComboboxLabel,
		ComboboxList,
		ComboboxTrigger,
		ComboboxValueIcon
	} from '#registry/components/combobox/index.ts';

	let field: HTMLDivElement | undefined = $state();
</script>

<Combobox>
	<div data-slot="stack">
		<ComboboxLabel>Status</ComboboxLabel>
		<div bind:this={field} data-slot="row">
			<ComboboxValueIcon />
			<ComboboxInput placeholder="Select a status" />
			<ComboboxTrigger aria-label="Show statuses">
				<ChevronDownIcon aria-hidden="true" />
			</ComboboxTrigger>
		</div>
	</div>
	<ComboboxContent anchor={field}>
		<ComboboxEmpty>No statuses found.</ComboboxEmpty>
		<ComboboxList>
			<ComboboxItem value="backlog" label="Backlog">
				<ComboboxItemIcon>
					<CircleIcon />
				</ComboboxItemIcon>
				<ComboboxItemText />
			</ComboboxItem>
			<ComboboxItem value="in-progress" label="In progress">
				<ComboboxItemIcon mirror>
					<ArrowRightIcon />
				</ComboboxItemIcon>
				<ComboboxItemText />
			</ComboboxItem>
			<ComboboxItem value="done" label="Done">
				<ComboboxItemIcon>
					<CircleCheckIcon />
				</ComboboxItemIcon>
				<ComboboxItemText />
			</ComboboxItem>
			<ComboboxItem value="canceled" label="Canceled">
				<ComboboxItemIcon>
					<CircleXIcon />
				</ComboboxItemIcon>
				<ComboboxItemText />
			</ComboboxItem>
		</ComboboxList>
	</ComboboxContent>
</Combobox>
