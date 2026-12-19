<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Separator } from '#registry/components/separator/index.ts';

	type Args = ComponentProps<typeof Separator>;

	/**
	 * Horizontal or vertical divider. Set `decorative` for visual dividers only;
	 * it then renders `role="none"` and omits `aria-orientation`.
	 */
	const { Story } = defineMeta({
		title: 'Components/Separator',
		component: Separator,
		tags: ['autodocs'],
		args: {
			orientation: 'horizontal',
			decorative: false
		},
		argTypes: {
			orientation: {
				control: 'select',
				options: ['horizontal', 'vertical']
			},
			decorative: { control: 'boolean' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template(args: Args)}
	<div class="flex h-16 w-80 items-center justify-center">
		<Separator {...args} />
	</div>
{/snippet}

<Story name="Playground" {template} />

<Story name="Vertical" args={{ orientation: 'vertical' }} {template} />

<Story name="Decorative" args={{ decorative: true }} {template} />

<Story name="Between content" asChild>
	<div class="flex w-80 flex-col gap-3">
		<p class="text-sm text-muted-foreground">Content above the separator.</p>
		<Separator />
		<p class="text-sm text-muted-foreground">Content below the separator.</p>
	</div>
</Story>
