<script lang="ts">
	import { Meter } from '#registry/components/meter/index.ts';
</script>

<div class="d-w d-stack" style="gap:16px">
	<Meter label="CPU" value={34} /><Meter label="Memory" value={78} tone="warning" /><Meter
		label="Disk"
		value={94}
		tone="danger"
	/>
</div>
