<script lang="ts">
	import type { ClassValue, HTMLAttributes } from 'svelte/elements';
	import { cn } from 'tailwind-variants';
	import { spinnerVariants, type SpinnerSize } from './spinner.variants';

	type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'class'> & {
		size?: SpinnerSize;
		label?: string;
		class?: ClassValue;
	};

	let { size = 'md', label = 'Loading', class: className, ...rest }: Props = $props();
</script>

<span
	role="status"
	aria-label={label}
	{...rest}
	class={spinnerVariants({ size, class: cn(className) })}
>
	<svg
		viewBox="0 0 24 24"
		fill="none"
		aria-hidden="true"
		class="size-full animate-spin motion-reduce:animate-none"
	>
		<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" class="opacity-25" />
		<path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
	</svg>
</span>
