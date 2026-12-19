<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants, type ButtonSize, type ButtonVariant } from '../button/button.variants';
	import { DialogClosePart } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogClosePart>, 'class'> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
		class?: ClassValue;
	};

	let { variant = 'outline', size = 'md', class: className, ...rest }: Props = $props();
</script>

<DialogClosePart {...rest} class={buttonVariants({ variant, size, class: cn(className) })} />
