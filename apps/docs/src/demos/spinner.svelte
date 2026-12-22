<script lang="ts">
	import { Spinner } from '#registry/components/spinner/index.ts';
</script>

<div class="d-row" style="gap:20px">
	<Spinner /><span style="color:var(--color-text-brand)"><Spinner label="Saving" /></span><span
		style="color:var(--color-text-muted)"
	>
		<Spinner />
	</span>
</div>
