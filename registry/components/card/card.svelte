<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	let { class: className, children, ...rest }: HTMLAttributes<HTMLElement> = $props();
</script>

<section class={['iui-surface iui-card', className]} {...rest}>{@render children?.()}</section>
