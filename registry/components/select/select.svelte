<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ChangeDetails } from '@ui-sdk/core';
	import type { SelectSharedOptions, SelectValueChangeReason } from '@ui-sdk/svelte/select';
	import { SelectFormInputPart, SelectRoot } from './select-parts';

	type Props = Omit<SelectSharedOptions<string>, 'open' | 'value'> & {
		open?: boolean;
		value?: string | null;
		defaultValue?: string | null;
		onValueChange?: (value: string | null, details: ChangeDetails<SelectValueChangeReason>) => void;
		children?: Snippet;
	};

	let { open = $bindable(), value = $bindable(), children, ...rest }: Props = $props();
</script>

<SelectRoot bind:open bind:value multiple={false} {...rest}>
	{@render children?.()}
	<SelectFormInputPart />
</SelectRoot>
