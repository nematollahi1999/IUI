<script lang="ts">
	import { Menubar } from '#registry/components/menubar/index.ts';
	import {
		Menu,
		MenuCheckboxItem,
		MenuContent,
		MenuItem,
		MenuRadioGroup,
		MenuRadioItem,
		MenuSeparator,
		MenuSub,
		MenuSubContent,
		MenuSubTrigger,
		MenuTrigger
	} from '#registry/components/menu/index.ts';
</script>

<Menubar>
	<Menu>
		<MenuTrigger>File</MenuTrigger><MenuContent>
			<MenuItem value="new">New server</MenuItem><MenuSub>
				<MenuSubTrigger>Export</MenuSubTrigger><MenuSubContent>
					<MenuItem value="csv">CSV</MenuItem><MenuItem value="json">JSON</MenuItem>
				</MenuSubContent>
			</MenuSub>
		</MenuContent>
	</Menu><Menu>
		<MenuTrigger>View</MenuTrigger><MenuContent>
			<MenuCheckboxItem value="grid" defaultChecked>Show grid</MenuCheckboxItem><MenuCheckboxItem
				value="ruler"
			>
				Show ruler
			</MenuCheckboxItem><MenuSeparator /><MenuRadioGroup defaultValue="system">
				{#each ['light', 'dark', 'system'] as t (t)}<MenuRadioItem value={t}>
						{t.charAt(0).toUpperCase() + t.slice(1)}
					</MenuRadioItem>{/each}
			</MenuRadioGroup>
		</MenuContent>
	</Menu><Menu>
		<MenuTrigger>Help</MenuTrigger><MenuContent>
			<MenuItem value="docs">Documentation</MenuItem>
		</MenuContent>
	</Menu>
</Menubar>
