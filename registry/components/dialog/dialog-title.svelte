<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DialogTitlePart } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogTitlePart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DialogTitlePart
	{...rest}
	class={cn('font-serif text-xl leading-snug tracking-tight text-foreground', className)}
/>
