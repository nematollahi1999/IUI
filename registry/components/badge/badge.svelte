<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = HTMLAttributes<HTMLSpanElement> & {
		variant?: 'default' | 'outline' | 'neutral' | 'success' | 'danger' | 'info' | 'warning';
		size?: 'sm' | 'md' | 'lg' | 'xl';
		iconOnly?: boolean;
	};

	let {
		variant = 'default',
		size = 'sm',
		iconOnly = false,
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<span
	class={['iui-badge', className]}
	data-variant={variant}
	data-size={size}
	data-icon-only={iconOnly ? '' : undefined}
	role={iconOnly ? 'img' : undefined}
	{...rest}
>
	{@render children?.()}
</span>
