<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLLabelAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';

	type Props = Omit<HTMLLabelAttributes, 'class'> & {
		class?: ClassValue;
		children?: Snippet;
	};

	let { class: className, children, ...rest }: Props = $props();
</script>

<label
	{...rest}
	class={cn(
		'inline-flex items-center gap-2 text-sm leading-none font-medium text-foreground select-none',
		className
	)}
>
	{@render children?.()}
</label>
