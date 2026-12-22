<script lang="ts">
	import {
		Combobox,
		ComboboxChip,
		ComboboxChips,
		ComboboxContent,
		ComboboxEmpty,
		ComboboxInput,
		ComboboxItem,
		ComboboxLabel,
		ComboboxList,
		ComboboxTrigger,
		ComboboxValue
	} from '#registry/components/combobox/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const tags = [
		{ value: 'svelte', label: 'Svelte' },
		{ value: 'vue', label: 'Vue' },
		{ value: 'node', label: 'Node.js' },
		{ value: 'postgres', label: 'Postgres' }
	];
</script>

<div class="d-w">
	<Combobox
		multiple
		defaultValue={['svelte', 'node']}
		itemToLabel={(v: string) => tags.find((t) => t.value === v)?.label ?? v}
	>
		<div class="d-stack" style="gap:6px">
			<ComboboxLabel>Stack</ComboboxLabel>
			<div class="iui-combobox-row">
				<ComboboxChips>
					<ComboboxValue>
						{#snippet children(state)}
							{#each state.value as string[] as value, i (value)}<ComboboxChip
									{value}
									removeLabel={`Remove ${state.labels[i]}`}
								>
									{state.labels[i]}
								</ComboboxChip>{/each}
						{/snippet}
					</ComboboxValue>
					<ComboboxInput placeholder="Add…" />
				</ComboboxChips>
				<ComboboxTrigger aria-label="Show options"><Icon name="chevron-down" /></ComboboxTrigger>
			</div>
		</div>
		<ComboboxContent>
			<ComboboxEmpty>No match.</ComboboxEmpty>
			<ComboboxList>
				{#each tags as t (t.value)}<ComboboxItem value={t.value} label={t.label}>
						{t.label}
					</ComboboxItem>{/each}
			</ComboboxList>
		</ComboboxContent>
	</Combobox>
</div>
