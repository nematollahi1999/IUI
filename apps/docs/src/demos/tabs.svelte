<script lang="ts">
	import { Tabs, TabsList, TabsPanel, TabsTab } from '#registry/components/tabs/index.ts';
</script>

<Tabs defaultValue="overview">
	<TabsList aria-label="Server">
		<TabsTab value="overview">Overview</TabsTab><TabsTab value="logs">Logs</TabsTab><TabsTab
			value="settings"
		>
			Settings
		</TabsTab>
	</TabsList><TabsPanel value="overview">CPU is at 34% and memory at 61%.</TabsPanel><TabsPanel
		value="logs"
	>
		No errors in the last hour.
	</TabsPanel><TabsPanel value="settings">Rename or move this server.</TabsPanel>
</Tabs>
