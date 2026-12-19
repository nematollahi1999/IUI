<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { buttonVariants } from '../button/button.variants';
	import { DialogTriggerPart } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogTriggerPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DialogTriggerPart {...rest} class={buttonVariants({ variant: 'outline', class: cn(className) })} />
