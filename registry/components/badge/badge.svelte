<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { badgeVariants, type BadgeVariant } from './badge.variants';

	type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'class'> & {
		variant?: BadgeVariant;
		class?: ClassValue;
		children?: Snippet;
	};

	let { variant, class: className, children, ...rest }: Props = $props();
</script>

<span {...rest} class={badgeVariants({ variant, class: cn(className) })}>
	{@render children?.()}
</span>
