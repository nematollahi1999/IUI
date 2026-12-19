<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { SelectGroupPart } from './select-parts';

	type Props = Omit<ComponentProps<typeof SelectGroupPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<SelectGroupPart {...rest} class={cn('py-1', className)} />
