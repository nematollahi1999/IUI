<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Label } from '#registry/components/label/index.ts';

	type Args = Omit<ComponentProps<typeof Label>, 'children'> & { children?: string };

	/**
	 * Native label for form controls, with support for `for` and wrapping
	 * inputs.
	 */
	const { Story } = defineMeta({
		title: 'Components/Label',
		component: Label,
		tags: ['autodocs'],
		render: template,
		args: {
			for: 'story-display-name',
			children: 'Display name'
		},
		argTypes: {
			for: { control: 'text' },
			children: { control: 'text' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template({ children, ...args }: Args)}
	<Label {...args}>{children ?? 'Label'}</Label>
{/snippet}

<Story name="Playground" />

<Story name="With input" asChild>
	<div class="flex w-72 flex-col gap-2">
		<Label for="story-label-input">Display name</Label>
		<input
			id="story-label-input"
			class="h-[var(--ui-control-md)] w-full rounded-md border border-input bg-surface px-3 text-sm text-surface-foreground shadow-xs"
			placeholder="Ada Lovelace"
		/>
	</div>
</Story>
