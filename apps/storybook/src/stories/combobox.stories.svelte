<script module lang="ts">
	import { defineMeta } from '@storybook/svelte-vite';
	import {
		Combobox,
		ComboboxClear,
		ComboboxContent,
		ComboboxEmpty,
		ComboboxInput,
		ComboboxItem,
		ComboboxItemIndicator,
		ComboboxLabel,
		ComboboxList,
		ComboboxTrigger
	} from '#registry/components/combobox/index.ts';

	const { Story } = defineMeta({
		title: 'Components/Combobox',
		tags: ['autodocs'],
		parameters: {
			docs: {
				description: {
					component:
						'Combobox built on the UI SDK combobox primitive. Typing filters the list, arrow keys move the highlight, and the selected value stays in sync.'
				}
			}
		}
	});

	const frameworks = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'next', label: 'Next.js' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'remix', label: 'Remix' },
		{ value: 'astro', label: 'Astro' }
	];
</script>

{#snippet chevron()}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
		<path d="m6 9 6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
{/snippet}

{#snippet check()}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
		<path d="m5 12 5 5 9-10" stroke-linecap="round" stroke-linejoin="round" />
	</svg>
{/snippet}

<Story name="Playground" asChild>
	<div class="w-full max-w-xs">
		<Combobox defaultValue="sveltekit">
			<ComboboxLabel>Framework</ComboboxLabel>
			<div class="flex items-center gap-2">
				<ComboboxInput placeholder="Search frameworks…" />
				<ComboboxClear aria-label="Clear framework">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						aria-hidden="true"
					>
						<path d="M6 6l12 12M18 6 6 18" stroke-linecap="round" />
					</svg>
				</ComboboxClear>
				<ComboboxTrigger aria-label="Show frameworks">
					{@render chevron()}
				</ComboboxTrigger>
			</div>
			<ComboboxContent align="start">
				<ComboboxEmpty>No frameworks found.</ComboboxEmpty>
				<ComboboxList>
					{#each frameworks as framework (framework.value)}
						<ComboboxItem value={framework.value} label={framework.label}>
							{framework.label}
							<ComboboxItemIndicator>{@render check()}</ComboboxItemIndicator>
						</ComboboxItem>
					{/each}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	</div>
</Story>

<Story name="Disabled" asChild>
	<div class="w-full max-w-xs">
		<Combobox disabled defaultValue="sveltekit">
			<ComboboxLabel>Framework</ComboboxLabel>
			<div class="flex items-center gap-2">
				<ComboboxInput placeholder="Search frameworks…" />
				<ComboboxTrigger aria-label="Show frameworks">
					{@render chevron()}
				</ComboboxTrigger>
			</div>
			<ComboboxContent>
				<ComboboxList>
					{#each frameworks as framework (framework.value)}
						<ComboboxItem value={framework.value} label={framework.label}>
							{framework.label}
						</ComboboxItem>
					{/each}
				</ComboboxList>
			</ComboboxContent>
		</Combobox>
	</div>
</Story>
