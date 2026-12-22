<script lang="ts">
	import { resolve } from '$app/paths';
	import { names } from './demos.ts';
</script>

<svelte:head><title>IUI components</title></svelte:head>

<main class="mx-auto max-w-3xl p-6">
	<h1 class="text-2xl font-semibold">IUI components</h1>
	<ul class="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
		{#each names as name (name)}
			<li><a class="underline" href={resolve('/components/[name]', { name })}>{name}</a></li>
		{/each}
	</ul>
</main>
