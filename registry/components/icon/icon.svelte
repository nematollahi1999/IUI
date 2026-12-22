<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { icons, type IconName } from './icons.ts';

	let {
		name,
		mirror = false,
		class: className = '',
		...rest
	}: { name: IconName; mirror?: boolean; class?: string } & SVGAttributes<SVGSVGElement> = $props();
</script>

<svg
	viewBox="0 0 20 20"
	fill="none"
	stroke="currentColor"
	stroke-width="1.75"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	data-mirror={mirror ? '' : undefined}
	class={['iui-icon', className]}
	{...rest}
>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- fixed strings from icons.ts -->
	{@html icons[name]}
</svg>
