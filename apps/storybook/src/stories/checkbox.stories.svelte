<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Checkbox } from '#registry/components/checkbox/index.ts';

	type Args = ComponentProps<typeof Checkbox>;

	/**
	 * Native checkbox with bindable `checked` and `indeterminate` states.
	 *
	 * The `class` prop applies to the wrapper span. Connect a label with `for`
	 * and the input `id`.
	 */
	const { Story } = defineMeta({
		title: 'Components/Checkbox',
		component: Checkbox,
		tags: ['autodocs'],
		args: {
			checked: false,
			indeterminate: false,
			disabled: false
		},
		argTypes: {
			checked: { control: 'boolean' },
			indeterminate: { control: 'boolean' },
			disabled: { control: 'boolean' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template(args: Args)}
	<Checkbox {...args} aria-label="Checkbox" />
{/snippet}

<Story name="Playground" {template} />

<Story name="Checked" args={{ checked: true }} />

<Story name="Indeterminate" args={{ indeterminate: true }} />

<Story name="Disabled" args={{ checked: true, disabled: true }} />

<Story name="With label" asChild>
	<div class="flex flex-col gap-3">
		<label class="flex items-center gap-2 text-sm" for="story-updates">
			<Checkbox id="story-updates" checked />
			Receive product updates
		</label>
		<label class="flex items-center gap-2 text-sm" for="story-terms">
			<Checkbox id="story-terms" indeterminate />
			Accept terms
		</label>
	</div>
</Story>
