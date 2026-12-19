<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Input } from '#registry/components/input/index.ts';

	type Args = ComponentProps<typeof Input>;

	/**
	 * Native text input with disabled and invalid states.
	 *
	 * It supports `bind:value`, file input styling, and connects to error text
	 * through `aria-describedby`.
	 */
	const { Story } = defineMeta({
		title: 'Components/Input',
		component: Input,
		tags: ['autodocs'],
		args: {
			type: 'text',
			placeholder: 'Ada Lovelace',
			value: '',
			disabled: false
		},
		argTypes: {
			type: {
				control: 'select',
				options: ['text', 'email', 'password', 'search', 'file']
			},
			placeholder: { control: 'text' },
			value: { control: 'text' },
			disabled: { control: 'boolean' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template(args: Args)}
	<Input {...args} />
{/snippet}

<Story name="Playground" {template} />

<Story name="Disabled">
	{#snippet template(args: Args)}
		<Input {...args} disabled placeholder="you@example.com" />
	{/snippet}
</Story>

<Story name="Invalid" asChild>
	<div class="flex w-72 flex-col gap-2">
		<label class="text-sm leading-none font-medium" for="story-invalid-email">Email</label>
		<Input
			id="story-invalid-email"
			type="email"
			value="not-an-email"
			aria-invalid="true"
			aria-describedby="story-invalid-email-error"
		/>
		<p id="story-invalid-email-error" class="text-sm text-destructive">
			Enter a valid email address.
		</p>
	</div>
</Story>
