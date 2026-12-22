<script lang="ts">
	import { resolve } from '$app/paths';
	import { demos } from '../../demos.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const Demo = $derived(demos.get(String(data.name)));
</script>

<svelte:head><title>{data.name} · IUI</title></svelte:head>

<main class="mx-auto max-w-3xl p-6">
	<a class="underline" href={resolve('/')}>All components</a>
	<h1 class="my-6 text-2xl font-semibold">{data.name}</h1>
	{#key data.name}
		<Demo />
	{/key}
</main>
