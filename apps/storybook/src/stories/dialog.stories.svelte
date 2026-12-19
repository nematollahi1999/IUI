<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		Dialog,
		DialogBackdrop,
		DialogClose,
		DialogContent,
		DialogDescription,
		DialogFooter,
		DialogHeader,
		DialogTitle,
		DialogTrigger
	} from '#registry/components/dialog/index.ts';
	import { Button } from '#registry/components/button/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Dialog',
		component: Dialog,
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Modal dialog built on the UI SDK dialog primitive. It traps focus, closes on Escape or an outside press, and returns focus to the trigger.'
				}
			}
		}
	});
</script>

{#snippet basicDialog()}
	<Dialog>
		<DialogTrigger>Edit profile</DialogTrigger>
		<DialogBackdrop />
		<DialogContent>
			<DialogHeader>
				<DialogTitle>Edit profile</DialogTitle>
				<DialogDescription>
					Make changes to your profile here. Your changes are saved when you press Save.
				</DialogDescription>
			</DialogHeader>
			<div class="grid gap-4">
				<label class="grid gap-1.5 text-sm font-medium" for="dialog-name">
					Display name
					<input
						id="dialog-name"
						class="flex h-[var(--ui-control-md)] w-full rounded-md border border-input bg-surface px-3 py-1 text-sm text-surface-foreground shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						value="Ada Lovelace"
					/>
				</label>
			</div>
			<DialogFooter>
				<DialogClose>Cancel</DialogClose>
				<DialogClose variant="primary">Save changes</DialogClose>
			</DialogFooter>
		</DialogContent>
	</Dialog>
{/snippet}

<Story name="Playground">
	{@render basicDialog()}
</Story>

<Story name="With close actions as buttons" asChild>
	<div class="flex gap-3">
		<Dialog>
			<DialogTrigger>Open dialog</DialogTrigger>
			<DialogBackdrop />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Confirm action</DialogTitle>
					<DialogDescription>This action cannot be undone.</DialogDescription>
				</DialogHeader>
				<DialogFooter>
					<DialogClose>Cancel</DialogClose>
					<DialogClose variant="destructive">Delete</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
		<Button variant="outline">Outside trigger</Button>
	</div>
</Story>
