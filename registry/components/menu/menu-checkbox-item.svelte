<script lang="ts">
	import { MenuCheckboxItem as Base, MenuItemIndicator } from '@ui-sdk/svelte/menu';
	import type { ComponentProps } from 'svelte';
	import Icon from '../icon/icon.svelte';

	let { children: content, checked = $bindable(), ...rest }: ComponentProps<typeof Base> = $props();
</script>

<Base bind:checked {...rest}>
	{#snippet children(state)}
		<MenuItemIndicator><Icon name="check" /></MenuItemIndicator>
		{@render content?.(state)}
	{/snippet}
</Base>
