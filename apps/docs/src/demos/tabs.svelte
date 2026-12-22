<!-- Adapted from the ui-sdk documentation (Apache-2.0). See NOTICE. -->
<script lang="ts">
	import { Tabs, TabsList, TabsPanel, TabsTab } from '#registry/components/tabs/index.ts';
</script>

<Tabs defaultValue="account">
	<TabsList aria-label="Settings">
		<TabsTab value="account">Account</TabsTab>
		<TabsTab value="password">Password</TabsTab>
	</TabsList>
	<TabsPanel value="account">Manage your profile.</TabsPanel>
	<TabsPanel value="password">Choose a new password.</TabsPanel>
</Tabs>
