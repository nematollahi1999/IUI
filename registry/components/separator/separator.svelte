<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { separatorVariants, type SeparatorOrientation } from './separator.variants';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class'> & {
		orientation?: SeparatorOrientation;
		decorative?: boolean;
		class?: ClassValue;
	};

	let {
		orientation = 'horizontal',
		decorative = false,
		class: className,
		...rest
	}: Props = $props();
</script>

<div
	{...rest}
	role={decorative ? 'none' : 'separator'}
	aria-orientation={decorative ? undefined : orientation}
	data-orientation={orientation}
	class={separatorVariants({ orientation, class: cn(className) })}
></div>
