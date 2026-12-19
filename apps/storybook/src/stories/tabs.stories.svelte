<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import { Tabs, TabsList, TabsPanel, TabsTab } from '#registry/components/tabs/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Tabs',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Tabs built on the UI SDK tabs primitive. Arrow keys move between tabs; the selected tab controls its panel.'
				}
			}
		}
	});
</script>

<Story name="Playground" asChild>
	<div class="w-full max-w-md">
		<Tabs defaultValue="account">
			<TabsList aria-label="Settings">
				<TabsTab value="account">Account</TabsTab>
				<TabsTab value="password">Password</TabsTab>
				<TabsTab value="notifications" disabled>Notifications</TabsTab>
			</TabsList>
			<TabsPanel value="account">
				<div class="rounded-lg border border-border bg-surface p-4 shadow-xs">
					<p class="font-medium">Account</p>
					<p class="text-muted-foreground">Manage your profile and contact details.</p>
				</div>
			</TabsPanel>
			<TabsPanel value="password">
				<div class="rounded-lg border border-border bg-surface p-4 shadow-xs">
					<p class="font-medium">Password</p>
					<p class="text-muted-foreground">Choose a new password for your account.</p>
				</div>
			</TabsPanel>
			<TabsPanel value="notifications">
				<div class="rounded-lg border border-border bg-surface p-4 shadow-xs">
					<p class="font-medium">Notifications</p>
				</div>
			</TabsPanel>
		</Tabs>
	</div>
</Story>

<Story name="Vertical" asChild>
	<div class="w-full max-w-md">
		<Tabs defaultValue="overview" orientation="vertical" class="gap-4">
			<TabsList aria-label="Sections">
				<TabsTab value="overview">Overview</TabsTab>
				<TabsTab value="activity">Activity</TabsTab>
				<TabsTab value="settings">Settings</TabsTab>
			</TabsList>
			<div class="flex-1 rounded-lg border border-border bg-surface p-4 shadow-xs">
				<TabsPanel value="overview">Overview panel</TabsPanel>
				<TabsPanel value="activity">Activity panel</TabsPanel>
				<TabsPanel value="settings">Settings panel</TabsPanel>
			</div>
		</Tabs>
	</div>
</Story>
