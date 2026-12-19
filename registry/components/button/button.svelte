<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants, type ButtonSize, type ButtonVariant } from './button.variants';

	type Props = Omit<HTMLButtonAttributes, 'class'> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
		class?: ClassValue;
		children?: Snippet;
	};

	let { variant, size, class: className, type = 'button', children, ...rest }: Props = $props();
</script>

<button {...rest} {type} class={buttonVariants({ variant, size, class: cn(className) })}>
	{@render children?.()}
</button>
