<script lang="ts">
	import { Progress } from '#registry/components/progress/index.ts';
</script>

<div class="d-w d-stack" style="gap:16px">
	<Progress label="Uploading backup" value={62} /><Progress
		label="Migrating"
		value={null}
		tone="neutral"
	/>
</div>
