<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ChangeDetails } from '@ui-sdk/core';
	import type { ComboboxSharedOptions, ComboboxValueChangeReason } from '@ui-sdk/svelte/combobox';
	import { ComboboxRoot } from './combobox-parts';

	type Props = Omit<ComboboxSharedOptions<string>, 'open' | 'query'> & {
		open?: boolean;
		query?: string;
		value?: string | null;
		defaultValue?: string | null;
		multiple?: false;
		onValueChange?: (
			value: string | null,
			details: ChangeDetails<ComboboxValueChangeReason>
		) => void;
		children?: Snippet;
	};

	let {
		open = $bindable(),
		query = $bindable(),
		value = $bindable(),
		children,
		...rest
	}: Props = $props();
</script>

<ComboboxRoot bind:open bind:query bind:value multiple={false} {...rest}>
	{@render children?.()}
</ComboboxRoot>
