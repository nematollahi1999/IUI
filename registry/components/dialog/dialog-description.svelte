<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { DialogDescriptionPart } from './dialog-parts';

	type Props = Omit<ComponentProps<typeof DialogDescriptionPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<DialogDescriptionPart {...rest} class={cn('text-sm text-muted-foreground', className)} />
