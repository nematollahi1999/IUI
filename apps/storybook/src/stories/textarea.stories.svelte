<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import type { ComponentProps } from 'svelte';
	import { Textarea } from '#registry/components/textarea/index.ts';

	type Args = ComponentProps<typeof Textarea>;

	/**
	 * Native multi-line text input with disabled and invalid states.
	 *
	 * It supports `bind:value`, a configurable `rows` count, and connects to
	 * error text through `aria-describedby`.
	 */
	const { Story } = defineMeta({
		title: 'Components/Textarea',
		component: Textarea,
		tags: ['autodocs'],
		args: {
			placeholder: 'What changed in this release?',
			value: '',
			rows: 3,
			disabled: false
		},
		argTypes: {
			placeholder: { control: 'text' },
			value: { control: 'text' },
			rows: { control: 'number' },
			disabled: { control: 'boolean' },
			class: { table: { disable: true } }
		}
	});
</script>

{#snippet template(args: Args)}
	<Textarea {...args} />
{/snippet}

<Story name="Playground" {template} />

<Story name="Disabled">
	{#snippet template(args: Args)}
		<Textarea {...args} disabled placeholder="Read only for now" />
	{/snippet}
</Story>

<Story name="Invalid" asChild>
	<div class="flex w-72 flex-col gap-2">
		<label class="text-sm leading-none font-medium" for="story-invalid-bio">Bio</label>
		<Textarea
			id="story-invalid-bio"
			value="Too long"
			aria-invalid="true"
			aria-describedby="story-invalid-bio-error"
		/>
		<p id="story-invalid-bio-error" class="text-sm text-destructive">
			Shorten the bio to 120 characters.
		</p>
	</div>
</Story>
