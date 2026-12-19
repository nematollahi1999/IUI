<script lang="ts">
	import { resolve } from '$app/paths';
	import { CLI_BIN, CLI_PACKAGE, REGISTRY_URL } from '#lib/placeholders.ts';
</script>

<svelte:head>
	<title>Component Registry Docs</title>
	<meta
		name="description"
		content="Documentation for the source-first Svelte 5 component registry."
	/>
</svelte:head>

<main class="min-h-dvh bg-background text-foreground">
	<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-20">
		<p class="text-sm font-medium tracking-wide text-muted-foreground uppercase">
			Phase 3 primitives
		</p>
		<h1 class="font-serif text-4xl tracking-display sm:text-5xl">Source-first Svelte components</h1>
		<p class="max-w-2xl text-lg text-muted-foreground">
			Components are copied into your project as editable source. The registry is the single source
			of truth.
		</p>
		<div class="flex flex-wrap items-center gap-3">
			<a
				href={resolve('/components')}
				class="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
			>
				Browse components
			</a>
			<a
				href={resolve('/themes')}
				class="inline-flex h-10 items-center rounded-md border border-input bg-surface px-4 text-sm font-medium text-surface-foreground transition-colors hover:bg-muted"
			>
				Open theme preview
			</a>
		</div>
		<div class="rounded-xl border border-border bg-surface p-6 shadow-sm">
			<h2 class="font-serif text-xl">Tier 1 primitives are ready</h2>
			<p class="mt-2 text-sm text-muted-foreground">
				Button, Input, Label, Badge, and Separator use typed variants and semantic tokens. The
				registry CLI and docs pages come in later phases.
			</p>
		</div>
		<dl class="grid gap-2 text-sm text-muted-foreground sm:grid-cols-[auto_1fr] sm:gap-x-4">
			<dt class="font-medium text-foreground">CLI package</dt>
			<dd><code>{CLI_PACKAGE}</code></dd>
			<dt class="font-medium text-foreground">CLI command</dt>
			<dd><code>{CLI_BIN}</code></dd>
			<dt class="font-medium text-foreground">Registry</dt>
			<dd><code>{REGISTRY_URL}</code></dd>
		</dl>
	</div>
</main>
