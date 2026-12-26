<script lang="ts">
	import { Button } from '#registry/components/button/index.ts';
	import { Icon } from '#registry/components/icon/index.ts';

	const variants = [
		'neutral',
		'primary',
		'secondary',
		'raised',
		'danger',
		'outline',
		'ghost'
	] as const;
</script>

<div class="d-grid7">
	{#each variants as v (v)}
		<Button variant={v}>{v.charAt(0).toUpperCase() + v.slice(1)}</Button>
	{/each}
	{#each variants as v (v)}
		<Button variant={v} onclick={() => new Promise((r) => setTimeout(r, 1500))}>
			<Icon name="plus" />Add
		</Button>
	{/each}
	{#each variants as v (v)}
		<Button variant={v} loading>Saving</Button>
	{/each}
	{#each variants as v (v)}
		<Button variant={v} disabled>Disabled</Button>
	{/each}
</div>
<div class="d-row" style="margin-top:16px">
	<Button size="sm" variant="primary">Small</Button>
	<Button variant="primary">Medium</Button>
	<Button size="lg" variant="primary">Large</Button>
	<Button size="xl" variant="primary">Extra large</Button>
	<Button aria-label="Add"><Icon name="plus" /></Button>
	<Button variant="secondary" aria-label="Edit"><Icon name="edit" /></Button>
	<Button variant="danger" aria-label="Delete"><Icon name="trash" /></Button>
</div>
