<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Button } from '#registry/components/button/index.ts';

	type Args = Omit<ComponentProps<typeof Button>, 'children'> & { children?: string };

	/**
	 * Native button with five visual variants and four sizes.
	 *
	 * The default `type` is `button`, so it does not submit a form by accident.
	 * Pass `type="submit"` or `type="reset"` when needed.
	 */
	const { Story } = defineMeta({
		title: 'Components/Button',
		component: Button,
		tags: ['autodocs'],
		render: template,
		args: {
			variant: 'primary',
			size: 'md',
			disabled: false,
			children: 'Button'
		},
		argTypes: {
			variant: {
				control: 'select',
				options: ['primary', 'secondary', 'outline', 'ghost', 'destructive']
			},
			size: {
				control: 'select',
				options: ['sm', 'md', 'lg', 'icon']
			},
			disabled: { control: 'boolean' },
			children: { control: 'text' },
			type: {
				control: 'select',
				options: ['button', 'submit', 'reset']
			},
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template({ children, ...args }: Args)}
	<Button {...args}>{children ?? 'Button'}</Button>
{/snippet}

<Story name="Playground" />

<Story name="Variants" asChild>
	<div class="flex flex-wrap items-center gap-3">
		<Button variant="primary">Primary</Button>
		<Button variant="secondary">Secondary</Button>
		<Button variant="outline">Outline</Button>
		<Button variant="ghost">Ghost</Button>
		<Button variant="destructive">Destructive</Button>
	</div>
</Story>

<Story name="Sizes" asChild>
	<div class="flex flex-wrap items-center gap-3">
		<Button size="sm">Small</Button>
		<Button size="md">Medium</Button>
		<Button size="lg">Large</Button>
		<Button size="icon" aria-label="Add item">
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="1.75"
				aria-hidden="true"
			>
				<path d="M12 5v14M5 12h14" stroke-linecap="round" />
			</svg>
		</Button>
	</div>
</Story>

<Story name="Disabled" args={{ disabled: true }} />
