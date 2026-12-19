<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		Select,
		SelectContent,
		SelectGroup,
		SelectGroupLabel,
		SelectItem,
		SelectLabel,
		SelectSeparator,
		SelectTrigger,
		SelectValue
	} from '#registry/components/select/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Select',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Select built on the UI SDK select primitive. It supports keyboard navigation, typeahead, groups, and a hidden input for forms.'
				}
			}
		}
	});
</script>

{#snippet chevron()}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
		<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
{/snippet}

<Story name="Playground" asChild>
	<div class="w-full max-w-xs">
		<Select placeholder="Select a role" defaultValue="editor" name="role">
			<SelectLabel>Role</SelectLabel>
			<SelectTrigger class="mt-1.5">
				<SelectValue />
				{@render chevron()}
			</SelectTrigger>
			<SelectContent align="start">
				<SelectGroup>
					<SelectGroupLabel>Workspace</SelectGroupLabel>
					<SelectItem value="viewer">Viewer</SelectItem>
					<SelectItem value="editor">Editor</SelectItem>
					<SelectItem value="admin" disabled>Admin</SelectItem>
				</SelectGroup>
				<SelectSeparator />
				<SelectItem value="billing">Billing</SelectItem>
			</SelectContent>
		</Select>
	</div>
</Story>

<Story name="Disabled" asChild>
	<div class="w-full max-w-xs">
		<Select disabled placeholder="Select a plan">
			<SelectLabel>Plan</SelectLabel>
			<SelectTrigger class="mt-1.5">
				<SelectValue />
				{@render chevron()}
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="free">Free</SelectItem>
			</SelectContent>
		</Select>
	</div>
</Story>
