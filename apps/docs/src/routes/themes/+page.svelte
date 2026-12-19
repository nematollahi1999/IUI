<script lang="ts">
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';

	type Theme = 'light' | 'dark';

	let theme = $state<Theme>('light');

	onMount(() => {
		const current = document.documentElement.dataset.theme;
		if (current === 'dark' || current === 'light') {
			theme = current;
		}
	});

	function setTheme(next: Theme) {
		theme = next;
		document.documentElement.dataset.theme = next;
	}

	const swatches = [
		{ name: 'background', token: '--ui-background', chip: 'border border-border bg-background' },
		{ name: 'surface', token: '--ui-surface', chip: 'border border-border bg-surface' },
		{ name: 'foreground', token: '--ui-foreground', chip: 'bg-foreground' },
		{ name: 'muted', token: '--ui-muted', chip: 'border border-border bg-muted' },
		{ name: 'primary', token: '--ui-primary', chip: 'bg-primary' },
		{ name: 'secondary', token: '--ui-secondary', chip: 'border border-border bg-secondary' },
		{ name: 'accent', token: '--ui-accent', chip: 'bg-accent' },
		{ name: 'destructive', token: '--ui-destructive', chip: 'bg-destructive' },
		{ name: 'border', token: '--ui-border', chip: 'bg-border' },
		{ name: 'input', token: '--ui-input', chip: 'bg-input' },
		{ name: 'ring', token: '--ui-ring', chip: 'bg-ring' }
	];

	const pairs = [
		{ label: 'Primary', chip: 'bg-primary text-primary-foreground' },
		{ label: 'Secondary', chip: 'bg-secondary text-secondary-foreground' },
		{ label: 'Accent', chip: 'bg-accent text-accent-foreground' },
		{ label: 'Destructive', chip: 'bg-destructive text-destructive-foreground' },
		{ label: 'Muted', chip: 'bg-muted text-muted-foreground' },
		{ label: 'Surface', chip: 'border border-border bg-surface text-surface-foreground' }
	];

	const radii = [
		{ label: 'rounded-xs', chip: 'rounded-xs' },
		{ label: 'rounded-sm', chip: 'rounded-sm' },
		{ label: 'rounded-md', chip: 'rounded-md' },
		{ label: 'rounded-lg', chip: 'rounded-lg' },
		{ label: 'rounded-xl', chip: 'rounded-xl' }
	];

	const shadows = [
		{ label: 'shadow-xs', chip: 'shadow-xs' },
		{ label: 'shadow-sm', chip: 'shadow-sm' },
		{ label: 'shadow-md', chip: 'shadow-md' },
		{ label: 'shadow-lg', chip: 'shadow-lg' }
	];
</script>

<svelte:head>
	<title>Theme preview · Component Registry Docs</title>
	<meta
		name="description"
		content="Preview the light and dark design tokens of the component registry."
	/>
</svelte:head>

<div class="min-h-dvh bg-background text-foreground">
	<header class="border-b border-border bg-surface">
		<div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
			<a
				href={resolve('/')}
				class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
			>
				&larr; Overview
			</a>
			<div class="flex items-center gap-2" role="group" aria-label="Theme">
				<button
					type="button"
					aria-pressed={theme === 'light'}
					onclick={() => setTheme('light')}
					class={[
						'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors',
						theme === 'light'
							? 'bg-primary text-primary-foreground'
							: 'text-muted-foreground hover:bg-muted hover:text-foreground'
					]}
				>
					Light
				</button>
				<button
					type="button"
					aria-pressed={theme === 'dark'}
					onclick={() => setTheme('dark')}
					class={[
						'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors',
						theme === 'dark'
							? 'bg-primary text-primary-foreground'
							: 'text-muted-foreground hover:bg-muted hover:text-foreground'
					]}
				>
					Dark
				</button>
			</div>
		</div>
	</header>

	<main class="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-12">
		<section class="flex flex-col gap-3">
			<p class="text-sm font-medium tracking-wide text-muted-foreground uppercase">
				Phase 2 tokens
			</p>
			<h1 class="font-serif text-4xl tracking-display">Theme preview</h1>
			<p class="max-w-2xl text-muted-foreground">
				Toggle the theme, check semantic color pairs, and see how a token override changes one
				subtree.
			</p>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="font-serif text-2xl">Semantic colors</h2>
			<div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{#each swatches as swatch (swatch.name)}
					<div class="rounded-lg border border-border bg-surface p-3 shadow-xs">
						<div class="h-14 rounded-sm {swatch.chip}"></div>
						<p class="mt-3 text-sm font-medium">{swatch.name}</p>
						<p class="font-mono text-xs text-muted-foreground">{swatch.token}</p>
					</div>
				{/each}
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="font-serif text-2xl">Foreground pairs</h2>
			<div class="flex flex-wrap gap-3">
				{#each pairs as pair (pair.label)}
					<span
						class="inline-flex h-10 items-center rounded-md px-4 text-sm font-medium {pair.chip}"
					>
						{pair.label}
					</span>
				{/each}
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="font-serif text-2xl">Typography</h2>
			<div class="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6 shadow-xs">
				<p class="font-serif text-3xl tracking-display">Editorial display heading</p>
				<p class="text-2xl font-semibold tracking-tight">Section heading</p>
				<p class="text-lg">Lead text for important context and introductions.</p>
				<p class="text-base">
					Body text uses the default sans stack with a comfortable line height.
				</p>
				<p class="text-sm text-muted-foreground">Small helper text for labels and descriptions.</p>
				<p class="text-xs text-muted-foreground">Caption text and metadata.</p>
				<p class="font-mono text-sm text-muted-foreground">const tokens = 'mono';</p>
			</div>
		</section>

		<section class="grid gap-8 lg:grid-cols-2">
			<div class="flex flex-col gap-4">
				<h2 class="font-serif text-2xl">Radii</h2>
				<div class="grid grid-cols-5 gap-3">
					{#each radii as radius (radius.label)}
						<div class="flex flex-col items-center gap-2">
							<div
								class="flex h-16 w-full items-center justify-center border border-border bg-surface {radius.chip}"
							></div>
							<span class="font-mono text-xs text-muted-foreground">{radius.label}</span>
						</div>
					{/each}
				</div>
			</div>

			<div class="flex flex-col gap-4">
				<h2 class="font-serif text-2xl">Shadows</h2>
				<div class="grid grid-cols-2 gap-4">
					{#each shadows as shadow (shadow.label)}
						<div
							class="flex h-20 items-center justify-center rounded-lg border border-border bg-surface text-sm font-medium {shadow.chip}"
						>
							{shadow.label}
						</div>
					{/each}
				</div>
			</div>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="font-serif text-2xl">Control heights</h2>
			<div class="flex flex-wrap items-center gap-3">
				<div class="flex h-8 items-center rounded-md border border-input bg-surface px-3 text-sm">
					Small &middot; 2rem
				</div>
				<div class="flex h-9 items-center rounded-md border border-input bg-surface px-3 text-sm">
					Medium &middot; 2.25rem
				</div>
				<div class="flex h-11 items-center rounded-md border border-input bg-surface px-3 text-sm">
					Large &middot; 2.75rem
				</div>
			</div>
		</section>

		<section class="grid gap-6 lg:grid-cols-2">
			<div
				data-theme="dark"
				class="rounded-xl border border-border bg-background p-6 text-foreground shadow-md"
			>
				<h2 class="font-serif text-xl">Scoped dark theme</h2>
				<p class="mt-2 text-sm text-muted-foreground">
					This panel sets <code>data-theme="dark"</code> on itself. Tokens apply to the subtree only.
				</p>
				<div class="mt-4 flex flex-wrap gap-2">
					<span class="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground">
						Primary
					</span>
					<span class="rounded-md bg-accent px-3 py-1.5 text-sm text-accent-foreground">
						Accent
					</span>
					<span class="rounded-md border border-border bg-surface px-3 py-1.5 text-sm">
						Surface
					</span>
				</div>
			</div>

			<div
				class="rounded-xl border border-border bg-surface p-6 shadow-xs"
				style="--ui-primary: oklch(0.46 0.15 40); --ui-primary-foreground: oklch(0.985 0.008 40);"
			>
				<h2 class="font-serif text-xl">Local token override</h2>
				<p class="mt-2 text-sm text-muted-foreground">
					Inline custom properties override primary colors for this panel only.
				</p>
				<div class="mt-4 flex flex-wrap gap-2">
					<span class="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground">
						Custom primary
					</span>
					<span class="rounded-md border border-border bg-background px-3 py-1.5 text-sm">
						Default surface
					</span>
				</div>
			</div>
		</section>
	</main>
</div>
