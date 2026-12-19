<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		Tooltip,
		TooltipArrow,
		TooltipContent,
		TooltipShortcut,
		TooltipTrigger
	} from '#registry/components/tooltip/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Tooltip',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Tooltip built on the UI SDK tooltip primitive. It opens on hover and keyboard focus, places itself against the trigger, and closes with Escape.'
				}
			}
		}
	});
</script>

{#snippet basicTooltip()}
	<div class="flex items-center gap-4 p-12">
		<Tooltip>
			<TooltipTrigger>Save draft</TooltipTrigger>
			<TooltipContent>
				Save your changes
				<TooltipArrow />
			</TooltipContent>
		</Tooltip>
		<Tooltip shortcut="mod+k">
			<TooltipTrigger>Search</TooltipTrigger>
			<TooltipContent>
				Open search
				<TooltipShortcut />
			</TooltipContent>
		</Tooltip>
	</div>
{/snippet}

<Story name="Playground">
	{@render basicTooltip()}
</Story>

<Story name="Sides" asChild>
	<div class="flex h-56 items-center justify-center gap-6">
		{#each ['top', 'right', 'bottom', 'left'] as const as side (side)}
			<Tooltip>
				<TooltipTrigger>{side}</TooltipTrigger>
				<TooltipContent {side}>On the {side}</TooltipContent>
			</Tooltip>
		{/each}
	</div>
</Story>
