<!-- Every component's basic demo on one page. A component missing from the
     groups below still appears, under "Other". -->
<script lang="ts">
	import type { Component } from 'svelte';
	import { Card } from '#registry/components/card/index.ts';

	const modules = import.meta.glob<{ default: Component }>('../demos/*.svelte', { eager: true });
	const demos = new Map(
		Object.entries(modules).map(([file, module]) => [
			file.slice('../demos/'.length, -'.svelte'.length),
			module.default
		])
	);

	const groups: [string, string][] = [
		['Actions', 'button toggle toolbar menu menubar command'],
		[
			'Forms',
			'field label input textarea password-input number-input otp-input date-input time-input date-picker calendar select combobox autocomplete listbox token-input trigger-menu checkbox radio switch slider rating segmented-control color-picker file-input image-cropper preferences'
		],
		['Overlays', 'dialog alert-dialog drawer popover hover-card tooltip'],
		['Navigation', 'tabs navigation-menu pagination stepper tree'],
		['Data', 'table card badge avatar timeline waterfall meter'],
		['Feedback', 'toast progress spinner'],
		['Layout', 'accordion collapsible carousel resizable scroll-area separator icon']
	];
	// Demos that need the whole row.
	const wide = new Set(['button', 'table', 'waterfall', 'stepper', 'field', 'icon', 'input']);

	const listed = new Set(groups.flatMap(([, names]) => names.split(' ')));
	const rest = [...demos.keys()].filter((name) => !listed.has(name));
	const all: [string, string][] = [...groups, ['Other', rest.join(' ')]];
	const sections = all
		.map(([title, names]) => ({ title, names: names.split(' ').filter((n) => demos.has(n)) }))
		.filter((section) => section.names.length);

	const label = (name: string) => name.charAt(0).toUpperCase() + name.slice(1).replaceAll('-', ' ');

	// Storybook sends links to the parent page, so jump inside this one instead.
	function jump(event: MouseEvent, id: string) {
		event.preventDefault();
		document.getElementById(id)?.scrollIntoView();
	}

	let { href }: { href?: (name: string) => string } = $props();
</script>

<main class="catalog">
	<header>
		<h1 class="text-display">Components</h1>
		<p>{demos.size} components. Open one to see all of its states.</p>
		<nav aria-label="Groups">
			{#each sections as section (section.title)}
				<a
					href="#{section.title.toLowerCase()}"
					onclick={(event) => jump(event, section.title.toLowerCase())}
				>
					{section.title}
				</a>
			{/each}
		</nav>
	</header>

	{#each sections as section (section.title)}
		<section id={section.title.toLowerCase()} aria-labelledby="{section.title}-title">
			<h2 class="text-heading" id="{section.title}-title">{section.title}</h2>
			<div class="catalog-grid">
				{#each section.names as name (name)}
					{@const Demo = demos.get(name)!}
					<Card class={wide.has(name) ? 'catalog-wide' : ''}>
						<h3 class="text-title">
							{#if href}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- a Storybook path, passed in -->
								<a href={href(name)} target="_top">{label(name)}</a>
							{:else}
								{label(name)}
							{/if}
						</h3>
						<div class="catalog-demo"><Demo /></div>
					</Card>
				{/each}
			</div>
		</section>
	{/each}
</main>

<style>
	.catalog {
		display: flex;
		flex-direction: column;
		gap: var(--space-12);
		max-width: 80rem;
		margin-inline: auto;
		padding: var(--space-6);
	}

	header :is(h1, p) {
		margin: 0 0 var(--space-2);
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
	}

	a {
		color: var(--color-text-brand);
	}

	h3 a {
		color: inherit;
		text-decoration: none;
	}

	h3 a:hover {
		text-decoration: underline;
	}

	h2 {
		margin: 0 0 var(--space-4);
	}

	h3 {
		margin: 0;
	}

	.catalog-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(26rem, 100%), 1fr));
		grid-auto-flow: dense;
		gap: var(--space-4);
	}

	.catalog-grid > :global(*) {
		min-width: 0;
	}

	.catalog-grid > :global(.catalog-wide) {
		grid-column: 1 / -1;
	}

	/* Wide demos scroll inside their card instead of stretching the page. */
	.catalog-demo {
		overflow-x: auto;
		padding: var(--space-1);
	}
</style>
