<script lang="ts">
	import { Button as Base } from '@ui-sdk/svelte/button';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	type Props = ComponentProps<typeof Base> & {
		variant?: 'neutral' | 'primary' | 'secondary' | 'raised' | 'outline' | 'ghost' | 'danger';
		size?: 'sm' | 'md' | 'lg' | 'xl';
		/** Shows the spinner and blocks presses. A promise returned from onclick does this by itself. */
		loading?: boolean;
	};

	let {
		variant = 'neutral',
		size = 'md',
		loading = false,
		disabled,
		children: content,
		...rest
	}: Props = $props();
</script>

<Base
	data-variant={variant}
	data-size={size}
	disabled={disabled || loading}
	{...rest}
	aria-busy={loading || undefined}
>
	{#snippet children(state)}
		<Icon name="spinner" class={loading ? '' : 'iui-spin-pending'} />
		{@render content?.(state)}
	{/snippet}
</Base>
