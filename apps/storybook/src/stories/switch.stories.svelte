<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Switch } from '#registry/components/switch/index.ts';

	type Args = ComponentProps<typeof Switch>;

	/**
	 * Toggle button with the `switch` role and bindable `checked` state.
	 *
	 * It is a native button, so Enter and Space toggle it. Give it a name with
	 * `aria-label` or `aria-labelledby`.
	 */
	const { Story } = defineMeta({
		title: 'Components/Switch',
		component: Switch,
		tags: ['autodocs'],
		args: {
			checked: false,
			disabled: false
		},
		argTypes: {
			checked: { control: 'boolean' },
			disabled: { control: 'boolean' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template(args: Args)}
	<Switch {...args} aria-label="Setting" />
{/snippet}

<Story name="Playground" {template} />

<Story name="Checked" args={{ checked: true }} />

<Story name="Disabled" args={{ disabled: true }} />

<Story name="With label" asChild>
	<div class="flex items-center gap-3">
		<Switch checked aria-label="Email notifications" />
		<span class="text-sm">Email notifications</span>
	</div>
</Story>
