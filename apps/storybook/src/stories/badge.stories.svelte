<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Badge } from '#registry/components/badge/index.ts';

	type Args = Omit<ComponentProps<typeof Badge>, 'children'> & { children?: string };

	/**
	 * Compact status or metadata label. Badge renders a non-interactive
	 * `<span>` and has four variants.
	 */
	const { Story } = defineMeta({
		title: 'Components/Badge',
		component: Badge,
		tags: ['autodocs'],
		render: template,
		args: {
			variant: 'secondary',
			children: 'Badge'
		},
		argTypes: {
			variant: {
				control: 'select',
				options: ['secondary', 'primary', 'outline', 'destructive']
			},
			children: { control: 'text' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template({ children, ...args }: Args)}
	<Badge {...args}>{children ?? 'Badge'}</Badge>
{/snippet}

<Story name="Playground" />

<Story name="Variants" asChild>
	<div class="flex flex-wrap items-center gap-2">
		<Badge>Secondary</Badge>
		<Badge variant="primary">Primary</Badge>
		<Badge variant="outline">Outline</Badge>
		<Badge variant="destructive">Destructive</Badge>
	</div>
</Story>
