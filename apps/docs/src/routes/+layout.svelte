<script lang="ts">
	import { onMount } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import { Switch } from '#registry/components/switch/index.ts';
	import type { LayoutProps } from './$types';
	import '../app.css';

	let { children }: LayoutProps = $props();

	const system = new MediaQuery('prefers-color-scheme: dark', false);
	let chosen = $state<string>();
	// The server does not know the theme, so the switch waits for the browser.
	let mounted = $state(false);
	const dark = $derived(mounted && (chosen ? chosen === 'dark' : system.current));

	onMount(() => {
		chosen = document.documentElement.dataset.theme;
		mounted = true;
	});

	function choose(checked: boolean) {
		chosen = checked ? 'dark' : 'light';
		document.documentElement.dataset.theme = chosen;
		try {
			localStorage.setItem('iui-theme', chosen);
		} catch {
			// Storage can be blocked. The choice then lasts until the page closes.
		}
	}
</script>

<header class="mx-auto flex max-w-3xl justify-end px-6 pt-4">
	<label><Switch checked={dark} onCheckedChange={choose} />Dark mode</label>
</header>

{@render children()}
