<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class'> & {
		class?: ClassValue;
		children?: Snippet;
	};

	let { class: className, children, ...rest }: Props = $props();
</script>

<div {...rest} class={cn('flex flex-col gap-1.5 text-start', className)}>
	{@render children?.()}
</div>
