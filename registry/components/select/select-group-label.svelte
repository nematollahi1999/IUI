<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { SelectGroupLabelPart } from './select-parts';

	type Props = Omit<ComponentProps<typeof SelectGroupLabelPart>, 'class'> & {
		class?: ClassValue;
	};

	let { class: className, ...rest }: Props = $props();
</script>

<SelectGroupLabelPart
	{...rest}
	class={cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', className)}
/>
