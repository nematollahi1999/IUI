<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Spinner } from '#registry/components/spinner/index.ts';

	type Args = ComponentProps<typeof Spinner>;

	/**
	 * Loading indicator with the `status` role and an accessible `label`.
	 *
	 * Three sizes are available: `sm`, `md`, and `lg`. The animation stops when
	 * the user prefers reduced motion.
	 */
	const { Story } = defineMeta({
		title: 'Components/Spinner',
		component: Spinner,
		tags: ['autodocs'],
		args: {
			size: 'md',
			label: 'Loading'
		},
		argTypes: {
			size: { control: 'select', options: ['sm', 'md', 'lg'] },
			label: { control: 'text' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template(args: Args)}
	<Spinner {...args} />
{/snippet}

<Story name="Playground" {template} />

<Story name="Sizes" asChild>
	<div class="flex items-center gap-6">
		<Spinner size="sm" label="Loading small" />
		<Spinner size="md" label="Loading medium" />
		<Spinner size="lg" label="Loading large" />
	</div>
</Story>

<Story name="Accent" asChild>
	<Spinner size="lg" label="Saving" class="text-primary" />
</Story>
