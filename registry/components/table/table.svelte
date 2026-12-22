<script lang="ts">
	import type { HTMLTableAttributes } from 'svelte/elements';

	// A plain table in a surface. Write rows and cells as usual.
	let { class: className, children, ...rest }: HTMLTableAttributes = $props();
</script>

<div class="iui-surface iui-table-wrap">
	<table class={['iui-table', className]} {...rest}>{@render children?.()}</table>
</div>
