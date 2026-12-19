<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		Popover,
		PopoverArrow,
		PopoverClose,
		PopoverContent,
		PopoverDescription,
		PopoverTitle,
		PopoverTrigger
	} from '#registry/components/popover/index.ts';
	import { Input } from '#registry/components/input/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Popover',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Popover built on the UI SDK popover primitive. It positions beside its trigger, manages focus and dismissal, and returns focus to the trigger.'
				}
			}
		}
	});
</script>

{#snippet basicPopover()}
	<Popover>
		<PopoverTrigger>Share document</PopoverTrigger>
		<PopoverContent>
			<PopoverArrow />
			<PopoverTitle>Share this document</PopoverTitle>
			<PopoverDescription>Anyone with the link can view it.</PopoverDescription>
			<div class="grid gap-1.5">
				<label class="text-sm font-medium" for="popover-link">Link</label>
				<Input id="popover-link" readonly value="https://example.com/d/roadmap" />
			</div>
			<div class="flex justify-end gap-2">
				<PopoverClose>Cancel</PopoverClose>
				<PopoverClose variant="primary">Copy link</PopoverClose>
			</div>
		</PopoverContent>
	</Popover>
{/snippet}

<Story name="Playground">
	{@render basicPopover()}
</Story>

<Story name="Top placement" asChild>
	<div class="flex h-56 items-end justify-center pb-4">
		<Popover>
			<PopoverTrigger>Details</PopoverTrigger>
			<PopoverContent side="top" align="start" sideOffset={8}>
				<PopoverTitle>Project details</PopoverTitle>
				<PopoverDescription>Last updated today.</PopoverDescription>
			</PopoverContent>
		</Popover>
	</div>
</Story>
