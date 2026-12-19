<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		DropdownMenu,
		DropdownMenuContent,
		DropdownMenuGroup,
		DropdownMenuItem,
		DropdownMenuLabel,
		DropdownMenuSeparator,
		DropdownMenuShortcut,
		DropdownMenuTrigger
	} from '#registry/components/dropdown-menu/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Dropdown Menu',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Dropdown menu built on the UI SDK menu primitive. Items are reachable by pointer, arrow keys, typeahead, and Enter.'
				}
			}
		}
	});
</script>

<Story name="Playground" asChild>
	<div class="flex justify-center py-16">
		<DropdownMenu>
			<DropdownMenuTrigger>Open menu</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				<DropdownMenuGroup>
					<DropdownMenuLabel>My account</DropdownMenuLabel>
					<DropdownMenuItem value="profile">
						Profile
						<DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
					</DropdownMenuItem>
					<DropdownMenuItem value="settings">
						Settings
						<DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
					</DropdownMenuItem>
				</DropdownMenuGroup>
				<DropdownMenuSeparator />
				<DropdownMenuItem value="share">Share</DropdownMenuItem>
				<DropdownMenuItem value="archive" disabled>Archive</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem value="delete" destructive>Delete account</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	</div>
</Story>
